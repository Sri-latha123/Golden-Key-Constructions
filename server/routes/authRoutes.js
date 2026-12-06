const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');
const { protectAdmin } = require('../middleware/authMiddleware');

const DEFAULT_ADMIN = {
  email: process.env.ADMIN_EMAIL || 'admin@goldenkey.com',
  password: process.env.ADMIN_PASSWORD || 'admin123',
  name: 'GoldenKey Admin',
  role: 'admin'
};

// @route   POST /api/auth/login
// @desc    Admin login & get JWT token
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password' });
  }

  try {
    // Check MongoDB first if connected
    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (user) {
        const isMatch = await user.matchPassword(password);
        if (isMatch) {
          const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role, name: user.name },
            process.env.JWT_SECRET || 'goldenkey_secret_token_key_2026_entrepreneur',
            { expiresIn: '7d' }
          );
          return res.json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
          });
        }
      }
    }

    // Default Fallback admin check
    if (
      email.toLowerCase() === DEFAULT_ADMIN.email.toLowerCase() &&
      password === DEFAULT_ADMIN.password
    ) {
      const token = jwt.sign(
        { id: 'admin-master', email: DEFAULT_ADMIN.email, role: 'admin', name: DEFAULT_ADMIN.name },
        process.env.JWT_SECRET || 'goldenkey_secret_token_key_2026_entrepreneur',
        { expiresIn: '7d' }
      );
      return res.json({
        success: true,
        token,
        user: { id: 'admin-master', name: DEFAULT_ADMIN.name, email: DEFAULT_ADMIN.email, role: 'admin' }
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid credentials. Use admin@goldenkey.com / admin123' });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
});

// @route   GET /api/auth/me
// @desc    Verify current user session
router.get('/me', protectAdmin, (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;
