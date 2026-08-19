const mongoose = require('mongoose');
const AgentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, default: 'Property Consultant (Demo)' },
  phone: { type: String, default: null },
  email: { type: String, default: null },
  avatar: { type: String, default: '' },
  specialization: { type: String, default: '' },
  isDemo: { type: Boolean, default: true },
  active: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Agent', AgentSchema);
