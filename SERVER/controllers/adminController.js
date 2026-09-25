const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Question = require('../models/Question');
const QuizAttempt = require('../models/QuizAttempt');

// GET /api/admin/stats
const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalQuestions, totalQuizzes, recentUsers] = await Promise.all([
    User.countDocuments(),
    Question.countDocuments(),
    QuizAttempt.countDocuments({ status: 'completed' }),
    User.find().sort({ createdAt: -1 }).limit(5).select('name email role createdAt'),
  ]);

  const questionsByCategory = await Question.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  res.json({
    totalUsers,
    totalQuestions,
    totalQuizzes,
    questionsByCategory,
    recentUsers,
  });
});

// GET /api/admin/users
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find()
    .select('-password')
    .sort({ createdAt: -1 });
  res.json(users);
});

// PATCH /api/admin/users/:id/role
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) {
    res.status(400);
    throw new Error('Role must be user or admin');
  }
  if (req.params.id === req.user._id.toString() && role !== 'admin') {
    res.status(400);
    throw new Error('You cannot remove your own admin access');
  }
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  ).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.json(user);
});

// DELETE /api/admin/users/:id
const deleteUser = asyncHandler(async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    res.status(400);
    throw new Error('You cannot delete your own account from admin panel');
  }
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  await QuizAttempt.deleteMany({ user: req.params.id });
  res.json({ message: 'User deleted', id: req.params.id });
});

module.exports = { getDashboardStats, getUsers, updateUserRole, deleteUser };
