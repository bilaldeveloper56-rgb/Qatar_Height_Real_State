const express = require('express');
const router = express.Router();
const {
  getApartments,
  getApartmentById,
  createApartment,
  updateApartment,
  deleteApartment
} = require('../controllers/apartmentController');
const { protect } = require('../middleware/auth');
const { validateApartmentInput } = require('../validators/apartmentValidator');

// Public read routes
router.get('/', getApartments);
router.get('/:id', getApartmentById);

// Protected Admin CRUD routes
router.post('/', protect, validateApartmentInput, createApartment);
router.put('/:id', protect, validateApartmentInput, updateApartment);
router.delete('/:id', protect, deleteApartment);

module.exports = router;
