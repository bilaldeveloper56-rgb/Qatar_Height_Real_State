const validateApartmentInput = (req, res, next) => {
  const { title, type, bedrooms, bathrooms, floor, status } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    errors.push('Title is required and must be at least 3 characters');
  }

  const validTypes = ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Penthouse'];
  if (!type || !validTypes.includes(type)) {
    errors.push(`Type must be one of: ${validTypes.join(', ')}`);
  }

  if (bedrooms === undefined || isNaN(bedrooms) || Number(bedrooms) < 0) {
    errors.push('Bedrooms must be a valid non-negative number');
  }

  if (bathrooms === undefined || isNaN(bathrooms) || Number(bathrooms) < 1) {
    errors.push('Bathrooms must be a valid number of at least 1');
  }

  if (floor === undefined || isNaN(floor)) {
    errors.push('Floor must be a valid number');
  }

  const validStatuses = ['Available', 'Reserved', 'Sold'];
  if (status && !validStatuses.includes(status)) {
    errors.push(`Status must be one of: ${validStatuses.join(', ')}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

module.exports = { validateApartmentInput };
