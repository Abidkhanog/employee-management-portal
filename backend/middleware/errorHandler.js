// middleware/errorHandler.js
// Catch-all error handler. Any error passed to next(err), or thrown
// synchronously in a route not already wrapped in try/catch, lands here.

function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error.',
  });
}

// 404 handler for unmatched routes
function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
}

module.exports = { errorHandler, notFound };
