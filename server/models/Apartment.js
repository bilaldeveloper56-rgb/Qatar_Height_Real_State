const mongoose = require('mongoose');

const apartmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Apartment title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters']
    },
    type: {
      type: String,
      required: [true, 'Apartment type is required'],
      enum: ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Penthouse']
    },
    bedrooms: {
      type: Number,
      required: [true, 'Number of bedrooms is required'],
      min: [0, 'Bedrooms cannot be negative'],
      max: [10, 'Bedrooms cannot exceed 10']
    },
    bathrooms: {
      type: Number,
      required: [true, 'Number of bathrooms is required'],
      min: [1, 'Must have at least 1 bathroom'],
      max: [10, 'Bathrooms cannot exceed 10']
    },
    area: {
      type: String,
      default: 'To be confirmed'
    },
    floor: {
      type: Number,
      required: [true, 'Floor number is required']
    },
    status: {
      type: String,
      required: true,
      enum: ['Available', 'Reserved', 'Sold'],
      default: 'Available'
    },
    priceNote: {
      type: String,
      default: 'Price: Contact for current information'
    },
    images: {
      type: [String],
      default: []
    },
    features: {
      type: [String],
      default: []
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    isDemo: {
      type: Boolean,
      default: true
    },
    purpose: { type: String, enum: ['Buy', 'Rent'], default: 'Buy' },
    propertyType: { type: String, enum: ['House', 'Apartment', 'Plot', 'Commercial', 'Shop', 'Office'], default: 'Apartment' },
    location: {
      area: { type: String, default: '' },
      city: { type: String, default: 'Peshawar' }
    },
    slug: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    agent: { type: String, default: '' }
  },
  {
    timestamps: true
  }
);

// Helpful compound indexes
apartmentSchema.index({ type: 1, bedrooms: 1, status: 1 });
apartmentSchema.index({ createdAt: -1 });

module.exports = mongoose.models.Apartment || mongoose.model('Apartment', apartmentSchema);
