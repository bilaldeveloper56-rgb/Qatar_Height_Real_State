const validateLoginInput = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    errors.push('A valid admin email is required');
  }

  if (!password || typeof password !== 'string' || password.length < 4) {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Login validation failed',
      errors
    });
  }

  next();
};

module.exports = { validateLoginInput };
