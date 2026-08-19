const validateApartmentInput = (req, res, next) => {
  const { title, type, propertyType, bedrooms, bathrooms, floor, status, purpose } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    errors.push('Title is required and must be at least 3 characters');
  }

  const validTypes = [
    'Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Penthouse',
    'House', 'Apartment', 'Plot', 'Commercial', 'Shop', 'Office', 'Custom'
  ];
  const typeToCheck = propertyType || type;
  if (typeToCheck && !validTypes.includes(typeToCheck)) {
    // If not standard, allow if string of reasonable length
    if (typeof typeToCheck !== 'string' || typeToCheck.trim().length < 2) {
      errors.push(`Type must be one of: ${validTypes.join(', ')}`);
    }
  }

  if (bedrooms !== undefined && (isNaN(bedrooms) || Number(bedrooms) < 0)) {
    errors.push('Bedrooms must be a valid non-negative number');
  }

  if (bathrooms !== undefined && (isNaN(bathrooms) || Number(bathrooms) < 0)) {
    errors.push('Bathrooms must be a valid non-negative number');
  }

  if (floor !== undefined && isNaN(floor)) {
    errors.push('Floor must be a valid number');
  }

  const validStatuses = ['Available', 'Reserved', 'Sold', 'Rented', 'Draft'];
  if (status && !validStatuses.includes(status)) {
    errors.push(`Status must be one of: ${validStatuses.join(', ')}`);
  }

  const validPurposes = ['Buy', 'Rent'];
  if (purpose && !validPurposes.includes(purpose)) {
    errors.push(`Purpose must be one of: ${validPurposes.join(', ')}`);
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
