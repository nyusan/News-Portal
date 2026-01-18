const auth = (req, res, next) => {
  // Authentication middleware
  // For now, just pass
  next();
};

module.exports = auth;