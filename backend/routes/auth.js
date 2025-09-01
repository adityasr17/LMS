const express = require('express');
const jwt = require('jsonwebtoken');
const externalApi = require('../services/externalApi');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Mock users for testing
const mockUsers = {
  'admin': [
    {
      id: 1,
      username: 'admin',
      email: 'admin@student.com',
      password: 'student123',
      role: 'student',
      name: 'John Student'
    },
    {
      id: 2,
      username: 'admin',
      email: 'admin@teacher.com',
      password: 'teacher123',
      role: 'teacher',
      name: 'Jane Teacher'
    }
  ]
};

// Login route
router.post('/login', async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({ message: 'Username, password, and role are required' });
    }

    // Check if we're in development mode and use mock authentication
    if (process.env.NODE_ENV === 'development') {
      const users = mockUsers[username];
      
      if (!users) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const user = users.find(u => u.role === role && u.password === password);
      
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Generate JWT token
      const token = jwt.sign(
        { 
          userId: user.id,
          username: user.username,
          email: user.email,
          role: user.role 
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          name: user.name
        }
      });
    } else {
      // Use external API for production
      const userData = await externalApi.authenticateUser(username, password, role);

      const token = jwt.sign(
        { 
          userId: userData.id,
          username: userData.username,
          email: userData.email,
          role: userData.role 
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: userData.id,
          username: userData.username,
          email: userData.email,
          role: userData.role,
          name: userData.name
        }
      });
    }
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(401).json({ message: error.message });
  }
});

// Verify token route
router.get('/verify', authenticateToken, async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      // Return mock user data for development
      const allUsers = Object.values(mockUsers).flat();
      const user = allUsers.find(u => u.id === req.user.userId);
      if (user) {
        res.json({
          valid: true,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            name: user.name
          }
        });
      } else {
        res.status(401).json({ message: 'Invalid token' });
      }
    } else {
      const userProfile = await externalApi.getUserProfile(req.user.userId);
      res.json({
        valid: true,
        user: userProfile
      });
    }
  } catch (error) {
    console.error('Token verification error:', error.message);
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Logout route (client-side token removal)
router.post('/logout', authenticateToken, (req, res) => {
  res.json({ message: 'Logout successful' });
});

module.exports = router;
