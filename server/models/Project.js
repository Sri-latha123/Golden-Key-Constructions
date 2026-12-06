const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['solar', 'construction', 'govt'],
    required: true
  },
  clientType: {
    type: String,
    enum: ['Government', 'Commercial', 'Residential', 'Industrial'],
    default: 'Commercial'
  },
  department: {
    type: String,
    default: ''
  },
  tenderNumber: {
    type: String,
    default: ''
  },
  location: {
    type: String,
    required: true
  },
  capacityOrArea: {
    type: String,
    required: true
  },
  budget: {
    type: String,
    default: ''
  },
  completionDate: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Completed', 'Ongoing', 'Under Tender'],
    default: 'Completed'
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80'
  },
  description: {
    type: String,
    required: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  metrics: {
    type: Map,
    of: String,
    default: {}
  }
}, {
  timestamps: true
});

module.exports = mongoose.models.Project || mongoose.model('Project', projectSchema);
