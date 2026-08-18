const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: ['Exterior', 'Apartments', 'Interior', 'Amenities', 'Location']
    },
    image: {
      type: String,
      required: true
    },
    altText: {
      type: String,
      required: true,
      trim: true
    },
    isDemo: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

gallerySchema.index({ category: 1 });

module.exports = mongoose.models.Gallery || mongoose.model('Gallery', gallerySchema);
