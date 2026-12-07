const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Question = require('../models/Question');
const QuizAttempt = require('../models/QuizAttempt');

async function loadUserWithQuestions(userId) {
  const user = await User.findById(userId)
    .populate('favorites', 'question category difficulty tags')
    .populate('completedQuestions', 'question category difficulty tags');

  if (!user) return null;

  return {
    favorites: user.favorites.filter(Boolean),
    completedQuestions: user.completedQuestions.filter(Boolean),
  };
}

const toggleFavorite = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const { questionId } = req.params;
  const isFavorited = user.favorites.some((id) => id.toString() === questionId);

  user.favorites = isFavorited
    ? user.favorites.filter((id) => id.toString() !== questionId)
    : [...user.favorites, questionId];

  await user.save();
  res.json({
    favorites: user.favorites,
    message: isFavorited ? 'Removed from favorites' : 'Added to favorites',
  });
});

const toggleComplete = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const { questionId } = req.params;
  const isCompleted = user.completedQuestions.some((id) => id.toString() === questionId);

  user.completedQuestions = isCompleted
    ? user.completedQuestions.filter((id) => id.toString() !== questionId)
    : [...user.completedQuestions, questionId];

  await user.save();
  res.json({
    completedQuestions: user.completedQuestions,
    message: isCompleted ? 'Marked as incomplete' : 'Marked as complete',
  });
});

async function computeUserStats(userId) {
  const userData = await loadUserWithQuestions(userId);
  if (!userData) return null;

  const { favorites, completedQuestions } = userData;
  const totalQuestions = await Question.countDocuments();
  const completedCount = completedQuestions.length;
  const completionRate =
    totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0;

  const categoryStats = await Question.aggregate([
    { $group: { _id: '$category', total: { $sum: 1 } } },
  ]);

  const completedByCategory = {};
  completedQuestions.forEach((q) => {
    if (q?.category) {
      completedByCategory[q.category] = (completedByCategory[q.category] || 0) + 1;
    }
  });

  const categoryProgress = categoryStats.map((c) => ({
    category: c._id,
    total: c.total,
    completed: completedByCategory[c._id] || 0,
    percent:
      c.total > 0
        ? Math.round(((completedByCategory[c._id] || 0) / c.total) * 100)
        : 0,
  }));

  const quizHistory = await QuizAttempt.find({
    user: userId,
    status: 'completed',
  })
    .sort({ completedAt: -1 })
    .limit(5)
    .select('percentage category difficulty completedAt score maxScore durationSec');

  const avgQuizScore =
    quizHistory.length > 0
      ? Math.round(quizHistory.reduce((sum, a) => sum + a.percentage, 0) / quizHistory.length)
      : 0;

  const weakCategories = categoryProgress
    .filter((c) => c.total > 0 && c.percent < 50)
    .sort((a, b) => a.percent - b.percent)
    .slice(0, 3)
    .map((c) => c.category);

  const totalQuizzes = await QuizAttempt.countDocuments({
    user: userId,
    status: 'completed',
  });

  return {
    favorites,
    completionRate,
    completedCount,
    favoritesCount: favorites.length,
    totalQuestions,
    categoryProgress,
    quizHistory,
    avgQuizScore,
    weakCategories,
    totalQuizzes,
  };
}

const getStats = asyncHandler(async (req, res) => {
  const stats = await computeUserStats(req.user._id);
  if (!stats) {
    res.status(404);
    throw new Error('User not found');
  }
  res.json(stats);
});

module.exports = { toggleFavorite, toggleComplete, getStats, computeUserStats };
