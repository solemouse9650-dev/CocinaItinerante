const express = require('express');
const { body } = require('express-validator');
const {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  addStudentToCourse,
  removeStudentFromCourse,
  getCourseStats
} = require('../controllers/courses');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

// Validation middleware
const createCourseValidation = [
  body('name').trim().notEmpty().withMessage('Course name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('level').isIn(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).withMessage('Invalid level'),
  body('modality').isIn(['online', 'presencial', 'híbrido']).withMessage('Invalid modality'),
  body('duration').trim().notEmpty().withMessage('Duration is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('teacher').isMongoId().withMessage('Valid teacher ID is required')
];

const updateCourseValidation = [
  body('name').optional().trim().notEmpty().withMessage('Course name cannot be empty'),
  body('description').optional().trim().notEmpty().withMessage('Description cannot be empty'),
  body('level').optional().isIn(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).withMessage('Invalid level'),
  body('modality').optional().isIn(['online', 'presencial', 'híbrido']).withMessage('Invalid modality'),
  body('duration').optional().trim().notEmpty().withMessage('Duration cannot be empty'),
  body('price').optional().isNumeric().withMessage('Price must be a number'),
  body('teacher').optional().isMongoId().withMessage('Valid teacher ID is required')
];

const addStudentValidation = [
  body('studentId').isMongoId().withMessage('Valid student ID is required')
];

// Public routes for authenticated users
router.get('/', getCourses);
router.get('/stats', getCourseStats);
router.get('/:id', getCourse);

// Admin-only routes
router.post('/', authorize('admin'), createCourseValidation, createCourse);
router.put('/:id', authorize('admin'), updateCourseValidation, updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);
router.post('/:id/students', authorize('admin'), addStudentValidation, addStudentToCourse);
router.delete('/:id/students/:studentId', authorize('admin'), removeStudentFromCourse);

module.exports = router;
