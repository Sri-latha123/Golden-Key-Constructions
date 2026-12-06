const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  division: {
    type: String,
    enum: ['Solar Energy', 'Civil Construction', 'Govt Tender Inquiry'],
    required: true
  },
  projectType: {
    type: String,
    default: 'General Consultation'
  },
  estimatedBudget: {
    type: String,
    default: 'Not specified'
  },
  roofAreaOrPlotSize: {
    type: String,
    default: 'Not specified'
  },
  location: {
    type: String,
    required: true
  },
  message: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['New', 'Inspection Scheduled', 'Feasibility Review', 'Quotation Sent', 'Contract Won', 'Closed'],
    default: 'New'
  }
}, {
  timestamps: true
});

module.exports = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
