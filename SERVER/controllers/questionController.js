const asyncHandler = require('express-async-handler');
const Question = require('../models/Question');

const getQuestions = asyncHandler(async (req, res) => {
  const { search, category, difficulty, page = 1, limit = 20 } = req.query;

  const query = {};
  if (search) query.$text = { $search: search };
  if (category && category !== 'All') query.category = category;
  if (difficulty && difficulty !== 'All') query.difficulty = difficulty;

  const skip = (Number(page) - 1) * Number(limit);
  const total = await Question.countDocuments(query);
  const questions = await Question.find(query)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  res.json({
    questions,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
  });
});

const getQuestionById = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) {
    res.status(404);
    throw new Error('Question not found');
  }
  res.json(question);
});

const createQuestion = asyncHandler(async (req, res) => {
  const { question, answer, category, difficulty, tags } = req.body;

  if (!question || !answer || !category) {
    res.status(400);
    throw new Error('Please fill in all required fields');
  }

  const newQuestion = await Question.create({
    question,
    answer,
    category,
    difficulty: difficulty || 'Medium',
    tags: tags || [],
    createdBy: req.user._id,
  });

  res.status(201).json(newQuestion);
});

const updateQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) {
    res.status(404);
    throw new Error('Question not found');
  }

  const updated = await Question.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.json(updated);
});

const deleteQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) {
    res.status(404);
    throw new Error('Question not found');
  }

  await Question.findByIdAndDelete(req.params.id);
  res.json({ message: 'Question deleted successfully', id: req.params.id });
});

module.exports = {
  getQuestions,
  getQuestionById,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};
