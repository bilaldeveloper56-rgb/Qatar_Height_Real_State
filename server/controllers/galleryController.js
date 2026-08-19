const DataStore = require('../services/dataStore');

// @desc    Get gallery images with category filter
// @route   GET /api/gallery
// @access  Public
const getGallery = async (req, res, next) => {
  try {
    const { category } = req.query;
    const items = await DataStore.getGallery(category);
    res.status(200).json({
      success: true,
      data: items,
      isDemo: true
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add demo gallery image
// @route   POST /api/gallery
// @access  Private/Admin
const addGalleryItem = async (req, res, next) => {
  try {
    const { title, category, image, imageUrl, altText } = req.body;
    const resolvedImage = image || imageUrl;
    if (!title || !category || !resolvedImage) {
      return res.status(400).json({
        success: false,
        message: 'Title, category, and image URL are required'
      });
    }

    const newItem = await DataStore.addGalleryItem({
      title,
      category,
      image: resolvedImage,
      altText: altText || title
    });

    res.status(201).json({
      success: true,
      data: newItem,
      message: 'Demo gallery photo added successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete gallery image
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deleteGalleryItem = async (req, res, next) => {
  try {
    const deleted = await DataStore.deleteGalleryItem(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `Gallery item with ID '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Demo gallery photo removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGallery,
  addGalleryItem,
  deleteGalleryItem
};
