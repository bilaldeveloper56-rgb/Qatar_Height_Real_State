const mongoose = require('mongoose');

const amenitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    icon: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    verificationStatus: {
      type: String,
      default: 'Demo / Subject to Verification'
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

module.exports = mongoose.models.Amenity || mongoose.model('Amenity', amenitySchema);
