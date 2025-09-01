const express = require('express');
const externalApi = require('../services/externalApi');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get user profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const userProfile = await externalApi.getUserProfile(req.user.userId);
    res.json(userProfile);
  } catch (error) {
    console.error('Get profile error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
