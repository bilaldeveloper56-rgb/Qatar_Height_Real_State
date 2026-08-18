const validateEnquiryInput = (req, res, next) => {
  const { name, phone, email, apartmentType, message } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name is required and must be at least 2 characters');
  }

  if (!phone || typeof phone !== 'string' || phone.trim().length < 6) {
    errors.push('A valid contact phone number is required');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    errors.push('A valid email address is required');
  }

  const validTypes = ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Penthouse', 'General Enquiry'];
  if (apartmentType && !validTypes.includes(apartmentType)) {
    errors.push(`Apartment type must be one of: ${validTypes.join(', ')}`);
  }

  if (!message || typeof message !== 'string' || message.trim().length < 5) {
    errors.push('Enquiry message is required and must be at least 5 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Enquiry form validation failed',
      errors
    });
  }

  next();
};

module.exports = { validateEnquiryInput };
