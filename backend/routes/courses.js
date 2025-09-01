const express = require('express');
const externalApi = require('../services/externalApi');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

// Mock courses for testing
const mockCourses = [
  {
    id: 1,
    title: 'Introduction to JavaScript',
    description: 'Learn the fundamentals of JavaScript programming language',
    instructor: 'Jane Teacher',
    instructorId: 2,
    duration: '8 weeks',
    level: 'Beginner',
    enrolledCount: 45,
    thumbnail: null
  },
  {
    id: 2,
    title: 'React Development',
    description: 'Build modern web applications with React.js',
    instructor: 'Jane Teacher',
    instructorId: 2,
    duration: '12 weeks',
    level: 'Intermediate',
    enrolledCount: 32,
    thumbnail: null
  },
  {
    id: 3,
    title: 'Node.js Backend Development',
    description: 'Create server-side applications with Node.js and Express',
    instructor: 'Jane Teacher',
    instructorId: 2,
    duration: '10 weeks',
    level: 'Intermediate',
    enrolledCount: 28,
    thumbnail: null
  }
];

const mockMaterials = {
  1: [
    {
      id: 1,
      title: 'JavaScript Basics',
      description: 'Introduction to variables, functions, and control structures',
      type: 'PDF',
      downloadUrl: '#',
      viewUrl: '#'
    },
    {
      id: 2,
      title: 'DOM Manipulation',
      description: 'Working with the Document Object Model',
      type: 'Video',
      downloadUrl: '#',
      viewUrl: '#'
    }
  ],
  2: [
    {
      id: 3,
      title: 'React Components',
      description: 'Building reusable UI components',
      type: 'PDF',
      downloadUrl: '#',
      viewUrl: '#'
    }
  ],
  3: [
    {
      id: 4,
      title: 'Express.js Fundamentals',
      description: 'Creating REST APIs with Express',
      type: 'PDF',
      downloadUrl: '#',
      viewUrl: '#'
    }
  ]
};

// Get all courses
router.get('/', authenticateToken, async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      res.json(mockCourses);
    } else {
      const filters = req.query;
      const courses = await externalApi.getCourses(filters);
      res.json(courses);
    }
  } catch (error) {
    console.error('Get courses error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Get course by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      const course = mockCourses.find(c => c.id === parseInt(req.params.id));
      if (course) {
        res.json(course);
      } else {
        res.status(404).json({ message: 'Course not found' });
      }
    } else {
      const course = await externalApi.getCourseById(req.params.id);
      res.json(course);
    }
  } catch (error) {
    console.error('Get course error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Get course materials
router.get('/:id/materials', authenticateToken, async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      const materials = mockMaterials[req.params.id] || [];
      res.json(materials);
    } else {
      const materials = await externalApi.getCourseMaterials(req.params.id);
      res.json(materials);
    }
  } catch (error) {
    console.error('Get course materials error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Create course (teachers only)
router.post('/', authenticateToken, authorizeRole(['teacher']), async (req, res) => {
  try {
    const courseData = {
      ...req.body,
      instructorId: req.user.userId
    };
    const course = await externalApi.createCourse(courseData);
    res.status(201).json(course);
  } catch (error) {
    console.error('Create course error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Update course (teachers only)
router.put('/:id', authenticateToken, authorizeRole(['teacher']), async (req, res) => {
  try {
    const course = await externalApi.updateCourse(req.params.id, req.body);
    res.json(course);
  } catch (error) {
    console.error('Update course error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
