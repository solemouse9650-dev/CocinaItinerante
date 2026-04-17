const express = require('express');
const { body } = require('express-validator');
const {
  getDashboardStats,
  getRecentActivity,
  sendNotification,
  getAllContent,
  updateContent,
  getSystemHealth,
  getSystemLogs,
  bulkOperation
} = require('../controllers/admin');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Apply authentication and admin authorization to all routes
router.use(protect);
router.use(authorize('admin'));

// Validation middleware
const sendNotificationValidation = [
  body('title').trim().notEmpty().withMessage('Notification title is required'),
  body('message').trim().notEmpty().withMessage('Notification message is required'),
  body('type').isIn(['info', 'warning', 'success', 'error']).withMessage('Invalid notification type'),
  body('recipients').notEmpty().withMessage('Recipients are required')
];

const updateContentValidation = [
  body('title').optional().trim(),
  body('description').optional().trim(),
  body('content').optional().trim(),
  body('buttonText').optional().trim(),
  body('buttonUrl').optional().trim()
];

const bulkOperationValidation = [
  body('operation').isIn(['delete', 'update']).withMessage('Invalid operation'),
  body('model').isIn(['User', 'Course']).withMessage('Invalid model'),
  body('ids').isArray().withMessage('IDs must be an array')
];

// Routes
router.get('/dashboard', getDashboardStats);
router.get('/activity', getRecentActivity);
router.post('/notifications', sendNotificationValidation, sendNotification);
router.get('/content', getAllContent);
router.put('/content/:id', updateContentValidation, updateContent);
router.get('/health', getSystemHealth);
router.get('/logs', getSystemLogs);
router.post('/bulk', bulkOperationValidation, bulkOperation);

module.exports = router;
