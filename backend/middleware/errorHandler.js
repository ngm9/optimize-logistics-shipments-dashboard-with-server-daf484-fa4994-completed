function errorHandler(err, req, res, next) {
  if (err.status && err.status < 500) {
    console.warn(`Rejected ${req.method} ${req.originalUrl}: ${err.message}`);
  } else {
    console.error('Error:', err);
  }

  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
