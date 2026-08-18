const express = require('express');
const router = express.Router();
const {
  getGallery,
  addGalleryItem,
  deleteGalleryItem
} = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');

router.get('/', getGallery);
router.post('/', protect, addGalleryItem);
router.delete('/:id', protect, deleteGalleryItem);

module.exports = router;
