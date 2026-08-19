const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [30, 'Phone cannot exceed 30 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    apartmentType: {
      type: String,
      required: [true, 'Apartment type preference is required'],
      enum: ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Penthouse', 'General Enquiry']
    },
    apartmentId: {
      type: String,
      default: null
    },
    message: {
      type: String,
      required: [true, 'Enquiry message is required'],
      trim: true,
      maxlength: [1500, 'Message cannot exceed 1500 characters']
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Follow-up', 'Closed'],
      default: 'New'
    },
    isDemo: {
      type: Boolean,
      default: true
    },
    preferredContact: { type: String, enum: ['Phone', 'Email', 'WhatsApp'], default: 'Email' },
    assignedAgent: { type: String, default: '' },
    notes: { type: String, default: '' },
    purpose: { type: String, default: '' }
  },
  {
    timestamps: true
  }
);

enquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
