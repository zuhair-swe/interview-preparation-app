// ─── notFound ─────────────────────────────────────────────────────────────────
// Catches any request that doesn't match a route and returns 404
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// ─── errorHandler ─────────────────────────────────────────────────────────────
// Global error handler — catches all errors thrown via next(error) or asyncHandler
const errorHandler = (err, req, res, next) => {
  // Sometimes Express attaches a 200 status even for errors — fix that
  const statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);

  res.status(statusCode).json({
    success: false,
    message: err.message,
    // Only show stack trace in development
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

module.exports = { notFound, errorHandler };