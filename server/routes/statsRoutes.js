const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Project = require('../models/Project');
const Inquiry = require('../models/Inquiry');
const fallbackStore = require('../middleware/fallbackStore');
const { getDbStatus } = require('../config/db');

// @route   GET /api/stats
// @desc    Get dashboard metrics, company achievements, and DB health
router.get('/', async (req, res) => {
  try {
    const dbStatus = getDbStatus();

    if (mongoose.connection.readyState === 1) {
      const [totalProjects, solarProjects, govtProjects, constructionProjects, totalInquiries] = await Promise.all([
        Project.countDocuments(),
        Project.countDocuments({ category: 'solar' }),
        Project.countDocuments({ category: 'govt' }),
        Project.countDocuments({ category: 'construction' }),
        Inquiry.countDocuments()
      ]);

      return res.json({
        success: true,
        database: dbStatus,
        data: {
          totalProjects,
          solarProjects,
          govtProjects,
          constructionProjects,
          totalInquiries,
          totalSolarKW: '3,850+ kWp',
          govtTendersExecuted: `${govtProjects > 0 ? govtProjects + 24 : '28+'}`,
          civilSqFtBuilt: '6,80,000+ sq.ft',
          carbonOffsetTons: '4,600+ Tons',
          satisfiedClients: '420+'
        }
      });
    }

    // Fallback store
    const stats = fallbackStore.getStats();
    res.json({
      success: true,
      database: dbStatus,
      data: stats
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving stats' });
  }
});

module.exports = router;
