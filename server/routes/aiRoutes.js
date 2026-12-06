const express = require('express');
const router = express.Router();
const {
  askRagAssistant,
  buildRagIndex,
  retrieveChunks,
  getRagStatus
} = require('../services/ragService');
const { protectAdmin } = require('../middleware/authMiddleware');

// @route   POST /api/ai/chat
// @desc    Ask the GoldenKey RAG AI Assistant
router.post('/chat', async (req, res) => {
  try {
    const { question, message, topK = 4 } = req.body;
    const query = (question || message || '').trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a question.'
      });
    }

    const result = await askRagAssistant(query, { topK });
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process AI query.'
    });
  }
});

// @route   POST /api/ai/search
// @desc    Raw semantic RAG chunk retrieval endpoint
router.post('/search', async (req, res) => {
  try {
    const { question, topK = 3 } = req.body;
    if (!question || !String(question).trim()) {
      return res.status(400).json({ success: false, message: 'Question is required' });
    }
    const chunks = await retrieveChunks(question, topK);
    res.json({ success: true, count: chunks.length, data: chunks });
  } catch (error) {
    console.error('AI Search Error:', error);
    res.status(500).json({ success: false, message: 'RAG search failed' });
  }
});

// @route   GET /api/ai/status
// @desc    Check RAG index status and sources
router.get('/status', async (req, res) => {
  try {
    let status = getRagStatus();
    if (status.indexedChunks === 0) {
      status = await buildRagIndex();
    }
    res.json({ success: true, data: status });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reading RAG status' });
  }
});

// @route   POST /api/ai/reindex
// @desc    Rebuild RAG index from documents & live MongoDB projects (Admin only)
router.post('/reindex', protectAdmin, async (req, res) => {
  try {
    const status = await buildRagIndex();
    res.json({
      success: true,
      message: `RAG Knowledge Base rebuilt with ${status.indexedChunks} chunks.`,
      data: status
    });
  } catch (error) {
    console.error('RAG Reindex Error:', error);
    res.status(500).json({ success: false, message: 'Failed to rebuild RAG index' });
  }
});

module.exports = router;
