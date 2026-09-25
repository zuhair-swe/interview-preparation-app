const asyncHandler = require('express-async-handler');
const { verifyToken } = require('../services/tokenService');
const User = require('../models/User');

// ─── protect ─────────────────────────────────────────────────────────────────
// Verifies JWT from Authorization header and attaches user to req.user
const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check for Bearer token in headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token provided');
  }

  try {
    const decoded = verifyToken(token);
    // Attach user (without password) to request object
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      res.status(401);
      throw new Error('User not found');
    }

    next(); // Move to the next middleware or route handler
  } catch (error) {
    res.status(401);
    throw new Error('Not authorized, token invalid or expired');
  }
});

// ─── adminOnly ────────────────────────────────────────────────────────────────
// Use AFTER protect — checks if the authenticated user is an admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    throw new Error('Access denied — admin only');
  }
};

module.exports = { protect, adminOnly };