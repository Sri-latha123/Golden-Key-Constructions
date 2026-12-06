const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Inquiry = require('../models/Inquiry');
const fallbackStore = require('../middleware/fallbackStore');
const { protectAdmin } = require('../middleware/authMiddleware');

// @route   POST /api/inquiries
// @desc    Submit a new customer or tender inquiry (Public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, division, projectType, estimatedBudget, roofAreaOrPlotSize, location, message } = req.body;

    if (!name || !email || !phone || !division || !location) {
      return res.status(400).json({ success: false, message: 'Please provide all mandatory contact details.' });
    }

    if (mongoose.connection.readyState === 1) {
      const inquiry = await Inquiry.create(req.body);
      return res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully! A GoldenKey technical advisor will contact you within 24 hours.',
        data: inquiry
      });
    }

    const inquiry = fallbackStore.createInquiry(req.body);
    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully! A GoldenKey technical advisor will contact you within 24 hours.',
      data: inquiry
    });
  } catch (error) {
    console.error('Inquiry submission error:', error);
    res.status(500).json({ success: false, message: 'Error processing inquiry submission' });
  }
});

// @route   GET /api/inquiries
// @desc    Get all inquiries (Admin only)
router.get('/', protectAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const inquiries = await Inquiry.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: inquiries.length, data: inquiries });
    }

    const inquiries = fallbackStore.getInquiries();
    res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving inquiries' });
  }
});

// @route   PATCH /api/inquiries/:id/status
// @desc    Update inquiry pipeline status (Admin only)
router.patch('/:id/status', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'Status is required' });
    }

    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(id)) {
      const updated = await Inquiry.findByIdAndUpdate(id, { status }, { new: true });
      if (updated) return res.json({ success: true, data: updated });
    }

    const updated = fallbackStore.updateInquiryStatus(id, status);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating inquiry status:', error);
    res.status(500).json({ success: false, message: 'Server error updating status' });
  }
});

// @route   DELETE /api/inquiries/:id
// @desc    Delete inquiry (Admin only)
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(id)) {
      await Inquiry.findByIdAndDelete(id);
      return res.json({ success: true, message: 'Inquiry deleted successfully' });
    }

    const removed = fallbackStore.deleteInquiry(id);
    if (!removed) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, message: 'Inquiry removed successfully' });
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
