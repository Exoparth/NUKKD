// @desc    Unknown route
export const notFound = (req, res) => {
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` });
};

// @desc    Turns thrown errors into { message, errors? } JSON.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  // Mongoose schema validation: report each field the way the app's forms do.
  if (err.name === 'ValidationError') {
    const errors = Object.fromEntries(Object.entries(err.errors).map(([field, e]) => [field, e.message]));
    return res.status(400).json({ message: 'Check the highlighted fields', errors });
  }
  // A malformed id in the URL means the item cannot exist.
  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Item not found' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'That already exists' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'That upload is too large' });
  }

  const status = err.status || 500;
  if (status >= 500) {
    console.error(err);
  }
  res.status(status).json({
    message: status >= 500 ? 'Something went wrong. Please try again.' : err.message,
    ...(err.details ? { errors: err.details } : {}),
  });
};
