const asyncHandler = require('express-async-handler');
const Question = require('../models/Question');
const QuizAttempt = require('../models/QuizAttempt');

const SCORE_MAP = { knew: 1, learning: 0.5, missed: 0 };

const stripAnswer = (q) => ({
  _id: q._id,
  question: q.question,
  category: q.category,
  difficulty: q.difficulty,
  tags: q.tags,
});

// POST /api/quiz/start
const startQuiz = asyncHandler(async (req, res) => {
  const { category = 'All', difficulty = 'All', count = 10, timedMinutes = null } = req.body;

  const numCount = Math.min(Math.max(Number(count) || 10, 5), 30);
  let matchQuery = {};
  if (category && category !== 'All') matchQuery.category = category;
  if (difficulty && difficulty !== 'All') matchQuery.difficulty = difficulty;

  const sampled = await Question.aggregate([
    { $match: matchQuery },
    { $sample: { size: numCount } },
  ]);

  if (sampled.length === 0) {
    res.status(400);
    throw new Error('No questions found for these filters. Try different category or difficulty.');
  }

  const attempt = await QuizAttempt.create({
    user: req.user._id,
    category,
    difficulty,
    questionCount: sampled.length,
    timedMinutes: timedMinutes ? Number(timedMinutes) : null,
    questions: sampled.map((q) => q._id),
    maxScore: sampled.length,
    status: 'in_progress',
  });

  res.status(201).json({
    attemptId: attempt._id,
    timedMinutes: attempt.timedMinutes,
    questions: sampled.map(stripAnswer),
    total: sampled.length,
  });
});

// POST /api/quiz/:attemptId/submit
const submitQuiz = asyncHandler(async (req, res) => {
  const { responses, durationSec } = req.body;
  const attempt = await QuizAttempt.findOne({
    _id: req.params.attemptId,
    user: req.user._id,
  });

  if (!attempt) {
    res.status(404);
    throw new Error('Quiz session not found');
  }
  if (attempt.status === 'completed') {
    res.status(400);
    throw new Error('This quiz was already submitted');
  }
  if (!responses || !Array.isArray(responses) || responses.length === 0) {
    res.status(400);
    throw new Error('Please rate all questions before submitting');
  }

  const questionIds = attempt.questions.map((id) => id.toString());
  let score = 0;
  const validResponses = [];

  for (const r of responses) {
    const qid = r.questionId?.toString();
    if (!questionIds.includes(qid)) continue;
    if (!['knew', 'learning', 'missed'].includes(r.rating)) continue;
    score += SCORE_MAP[r.rating];
    validResponses.push({
      question: qid,
      rating: r.rating,
      timeSpentSec: r.timeSpentSec || 0,
    });
  }

  const maxScore = attempt.questions.length;
  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

  attempt.responses = validResponses;
  attempt.score = score;
  attempt.maxScore = maxScore;
  attempt.percentage = percentage;
  attempt.status = 'completed';
  attempt.completedAt = new Date();
  attempt.durationSec = durationSec || 0;
  await attempt.save();

  const questions = await Question.find({ _id: { $in: attempt.questions } });
  const questionMap = Object.fromEntries(questions.map((q) => [q._id.toString(), q]));

  const breakdown = validResponses.map((r) => ({
    questionId: r.question,
    rating: r.rating,
    points: SCORE_MAP[r.rating],
    question: questionMap[r.question.toString()]?.question,
    answer: questionMap[r.question.toString()]?.answer,
    category: questionMap[r.question.toString()]?.category,
    difficulty: questionMap[r.question.toString()]?.difficulty,
  }));

  const ratingCounts = { knew: 0, learning: 0, missed: 0 };
  validResponses.forEach((r) => ratingCounts[r.rating]++);

  res.json({
    attemptId: attempt._id,
    score,
    maxScore,
    percentage,
    durationSec: attempt.durationSec,
    ratingCounts,
    breakdown,
    category: attempt.category,
    difficulty: attempt.difficulty,
  });
});

// GET /api/quiz/history
const getQuizHistory = asyncHandler(async (req, res) => {
  const attempts = await QuizAttempt.find({
    user: req.user._id,
    status: 'completed',
  })
    .sort({ completedAt: -1 })
    .limit(20)
    .select('-responses');

  res.json(attempts);
});

// GET /api/quiz/:attemptId
const getQuizAttempt = asyncHandler(async (req, res) => {
  const attempt = await QuizAttempt.findOne({
    _id: req.params.attemptId,
    user: req.user._id,
    status: 'completed',
  }).populate('questions', 'question answer category difficulty tags');

  if (!attempt) {
    res.status(404);
    throw new Error('Quiz result not found');
  }

  const breakdown = attempt.responses.map((r) => {
    const q = attempt.questions.find(
      (ques) => ques._id.toString() === r.question.toString()
    );
    return {
      questionId: r.question,
      rating: r.rating,
      points: SCORE_MAP[r.rating],
      question: q?.question,
      answer: q?.answer,
      category: q?.category,
      difficulty: q?.difficulty,
    };
  });

  res.json({
    attemptId: attempt._id,
    score: attempt.score,
    maxScore: attempt.maxScore,
    percentage: attempt.percentage,
    durationSec: attempt.durationSec,
    category: attempt.category,
    difficulty: attempt.difficulty,
    completedAt: attempt.completedAt,
    breakdown,
  });
});

module.exports = { startQuiz, submitQuiz, getQuizHistory, getQuizAttempt };
