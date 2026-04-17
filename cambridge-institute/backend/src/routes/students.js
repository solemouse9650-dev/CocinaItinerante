const express = require('express');
const { body } = require('express-validator');
const {
  getStudents,
  getStudent,
  updateStudent,
  addGrade,
  addAttendance,
  addNote,
  updateProgress,
  getStudentStats
} = require('../controllers/students');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

// Validation middleware
const updateStudentValidation = [
  body('level').optional().isIn(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).withMessage('Invalid level'),
  body('progress').optional().isInt({ min: 0, max: 100 }).withMessage('Progress must be between 0 and 100')
];

const addGradeValidation = [
  body('assignment').trim().notEmpty().withMessage('Assignment name is required'),
  body('score').isInt({ min: 0, max: 100 }).withMessage('Score must be between 0 and 100'),
  body('course').isMongoId().withMessage('Valid course ID is required'),
  body('feedback').optional().trim()
];

const addAttendanceValidation = [
  body('date').isISO8601().withMessage('Valid date is required'),
  body('status').isIn(['present', 'absent', 'late']).withMessage('Invalid attendance status'),
  body('course').isMongoId().withMessage('Valid course ID is required')
];

const addNoteValidation = [
  body('content').trim().notEmpty().withMessage('Note content is required'),
  body('type').optional().isIn(['progress', 'behavior', 'achievement', 'concern']).withMessage('Invalid note type')
];

const updateProgressValidation = [
  body('progress').optional().isInt({ min: 0, max: 100 }).withMessage('Progress must be between 0 and 100'),
  body('level').optional().isIn(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).withMessage('Invalid level')
];

// Routes
router.get('/', getStudents);
router.get('/stats', getStudentStats);
router.get('/:id', getStudent);
router.put('/:id', updateStudentValidation, updateStudent);
router.post('/:id/grades', addGradeValidation, addGrade);
router.post('/:id/attendance', addAttendanceValidation, addAttendance);
router.post('/:id/notes', addNoteValidation, addNote);
router.put('/:id/progress', updateProgressValidation, updateProgress);

module.exports = router;
