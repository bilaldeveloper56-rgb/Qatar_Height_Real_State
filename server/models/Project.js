const mongoose = require('mongoose');
const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, default: 'Residential' },
  location: {
    area: { type: String, default: '' },
    city: { type: String, default: 'Peshawar' }
  },
  status: { type: String, enum: ['Upcoming', 'Under Construction', 'Completed'], default: 'Upcoming' },
  description: { type: String, default: '' },
  images: [{ type: String }],
  units: { type: String, default: 'To be confirmed' },
  completionDate: { type: String, default: 'To be confirmed' },
  isDemo: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Project', ProjectSchema);
