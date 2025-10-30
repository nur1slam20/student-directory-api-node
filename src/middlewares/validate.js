function formatZodErrors(error) {
  return error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
}

function validate(schema) {
  return (req, res, next) => {
    try {
      const parsed = schema.parse(req.body);
      req.body = parsed;
      next();
    } catch (err) {
      if (err && err.issues) {
        return res.status(400).json({ message: 'Validation error', errors: formatZodErrors(err) });
      }
      return next(err);
    }
  };
}

module.exports = { validate };


