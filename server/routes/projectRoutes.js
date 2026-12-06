const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Project = require('../models/Project');
const fallbackStore = require('../middleware/fallbackStore');
const { protectAdmin } = require('../middleware/authMiddleware');
const { buildRagIndex } = require('../services/ragService');

// @route   GET /api/projects
// @desc    Get all projects (with filtering)
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;

    if (mongoose.connection.readyState === 1) {
      let filter = {};
      if (category && category !== 'all') {
        filter.category = category;
      }
      if (featured === 'true') {
        filter.featured = true;
      }
      const projects = await Project.find(filter).sort({ createdAt: -1 });
      return res.json({ success: true, count: projects.length, data: projects });
    }

    // Fallback store
    const projects = fallbackStore.getProjects({ category, featured });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving projects' });
  }
});

// @route   GET /api/projects/:id
// @desc    Get single project details
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        const project = await Project.findById(id);
        if (project) return res.json({ success: true, data: project });
      }
    }

    const fallbackProject = fallbackStore.getProjectById(id);
    if (!fallbackProject) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: fallbackProject });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/projects
// @desc    Create new project (Admin only)
router.post('/', protectAdmin, async (req, res) => {
  try {
    const { title, category, clientType, department, tenderNumber, location, capacityOrArea, budget, completionDate, status, image, description, featured } = req.body;

    if (!title || !category || !location || !capacityOrArea || !description) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields' });
    }

    if (mongoose.connection.readyState === 1) {
      const project = await Project.create(req.body);
      buildRagIndex().catch(() => {});
      return res.status(201).json({ success: true, data: project });
    }

    const newProject = fallbackStore.createProject(req.body);
    buildRagIndex().catch(() => {});
    res.status(201).json({ success: true, data: newProject });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ success: false, message: error.message || 'Error creating project' });
  }
});

// @route   PUT /api/projects/:id
// @desc    Update project (Admin only)
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(id)) {
      const updated = await Project.findByIdAndUpdate(id, req.body, { new: true });
      if (updated) {
        buildRagIndex().catch(() => {});
        return res.json({ success: true, data: updated });
      }
    }

    const updated = fallbackStore.updateProject(id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    buildRagIndex().catch(() => {});
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ success: false, message: 'Server error updating project' });
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete project (Admin only)
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(id)) {
      await Project.findByIdAndDelete(id);
      buildRagIndex().catch(() => {});
      return res.json({ success: true, message: 'Project deleted successfully' });
    }

    const removed = fallbackStore.deleteProject(id);
    if (!removed) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    buildRagIndex().catch(() => {});
    res.json({ success: true, message: 'Project removed successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ success: false, message: 'Server error deleting project' });
  }
});

module.exports = router;
