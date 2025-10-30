function notFoundHandler(req, res, next) {
  if (!res.headersSent) {
    return res.status(404).json({ message: 'Not Found' });
  }
  return next();
}

function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  // Prisma unique violation
  if (err && err.code === 'P2002') {
    return res.status(400).json({ message: 'Email must be unique' });
  }

  if (res.headersSent) return next(err);

  // unexpected
  return res.status(500).json({ message: 'Internal Server Error' });
}

module.exports = { errorHandler, notFoundHandler };


