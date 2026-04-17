const User = require('../models/User');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Notification = require('../models/Notification');
const Content = require('../models/Content');

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    // User statistics
    const totalUsers = await User.countDocuments({ isActive: true });
    const totalStudents = await User.countDocuments({ role: 'student', isActive: true });
    const totalTeachers = await User.countDocuments({ role: 'teacher', isActive: true });
    
    // Course statistics
    const totalCourses = await Course.countDocuments({ isActive: true });
    const activeCourses = await Course.countDocuments({ isActive: true });
    
    // Recent activity
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const newUsers = await User.countDocuments({ 
      createdAt: { $gte: thirtyDaysAgo },
      isActive: true 
    });
    
    // Student progress
    const avgStudentProgress = await Student.aggregate([
      { $group: { _id: null, avgProgress: { $avg: '$progress' } } }
    ]);
    
    // Recent notifications
    const recentNotifications = await Notification.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });

    res.status(200).json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          students: totalStudents,
          teachers: totalTeachers,
          newThisMonth: newUsers
        },
        courses: {
          total: totalCourses,
          active: activeCourses
        },
        progress: {
          averageStudentProgress: avgStudentProgress[0]?.avgProgress || 0
        },
        activity: {
          recentNotifications
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recent activity
// @route   GET /api/admin/activity
// @access  Private/Admin
exports.getRecentActivity = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    // Recent user registrations
    const recentUsers = await User.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('name email role createdAt');

    // Recent course enrollments
    const recentEnrollments = await Course.find({ isActive: true })
      .populate('students', 'name email')
      .sort({ updatedAt: -1 })
      .limit(limit);

    // Recent notifications
    const recentNotifications = await Notification.find()
      .populate('recipient', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit);

    res.status(200).json({
      success: true,
      data: {
        recentUsers,
        recentEnrollments,
        recentNotifications
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send notification to users
// @route   POST /api/admin/notifications
// @access  Private/Admin
exports.sendNotification = async (req, res, next) => {
  try {
    const { title, message, type, recipients, priority = 'medium' } = req.body;

    let notificationPromises = [];

    if (recipients === 'all') {
      // Send to all active users
      const users = await User.find({ isActive: true });
      notificationPromises = users.map(user => 
        Notification.create({
          title,
          message,
          type,
          recipient: user._id,
          sender: req.user._id,
          priority
        })
      );
    } else if (recipients === 'students') {
      // Send to all students
      const students = await User.find({ role: 'student', isActive: true });
      notificationPromises = students.map(student => 
        Notification.create({
          title,
          message,
          type,
          recipient: student._id,
          sender: req.user._id,
          priority
        })
      );
    } else if (recipients === 'teachers') {
      // Send to all teachers
      const teachers = await User.find({ role: 'teacher', isActive: true });
      notificationPromises = teachers.map(teacher => 
        Notification.create({
          title,
          message,
          type,
          recipient: teacher._id,
          sender: req.user._id,
          priority
        })
      );
    } else if (Array.isArray(recipients)) {
      // Send to specific users
      notificationPromises = recipients.map(userId => 
        Notification.create({
          title,
          message,
          type,
          recipient: userId,
          sender: req.user._id,
          priority
        })
      );
    }

    await Promise.all(notificationPromises);

    res.status(201).json({
      success: true,
      message: `Notification sent to ${notificationPromises.length} users`
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all content
// @route   GET /api/admin/content
// @access  Private/Admin
exports.getAllContent = async (req, res, next) => {
  try {
    let query = {};
    
    if (req.query.type) {
      query.type = req.query.type;
    }
    
    if (req.query.language) {
      query.language = req.query.language;
    }

    const content = await Content.find(query)
      .populate('updatedBy', 'name')
      .sort({ type: 1, order: 1 });

    res.status(200).json({
      success: true,
      data: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update content
// @route   PUT /api/admin/content/:id
// @access  Private/Admin
exports.updateContent = async (req, res, next) => {
  try {
    const content = await Content.findByIdAndUpdate(
      req.params.id,
      { 
        ...req.body,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('updatedBy', 'name');

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }

    res.status(200).json({
      success: true,
      data: content,
      message: 'Content updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get system health
// @route   GET /api/admin/health
// @access  Private/Admin
exports.getSystemHealth = async (req, res, next) => {
  try {
    const health = {
      database: 'connected',
      server: 'running',
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      timestamp: new Date()
    };

    // Test database connection
    try {
      await User.findOne().limit(1);
      health.database = 'healthy';
    } catch (error) {
      health.database = 'error';
    }

    res.status(200).json({
      success: true,
      data: health
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get system logs
// @route   GET /api/admin/logs
// @access  Private/Admin
exports.getSystemLogs = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const level = req.query.level || 'info';
    
    // This is a placeholder - in production you'd use a proper logging system
    const logs = [
      {
        timestamp: new Date(),
        level: 'info',
        message: 'System health check completed',
        user: req.user.name
      }
    ];

    res.status(200).json({
      success: true,
      data: logs.slice(0, limit)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Bulk operations
// @route   POST /api/admin/bulk
// @access  Private/Admin
exports.bulkOperation = async (req, res, next) => {
  try {
    const { operation, model, ids, data } = req.body;

    let results = [];

    switch (operation) {
      case 'delete':
        if (model === 'User') {
          results = await User.updateMany(
            { _id: { $in: ids } },
            { isActive: false }
          );
        } else if (model === 'Course') {
          results = await Course.updateMany(
            { _id: { $in: ids } },
            { isActive: false }
          );
        }
        break;

      case 'update':
        if (model === 'User') {
          results = await User.updateMany(
            { _id: { $in: ids } },
            data
          );
        } else if (model === 'Course') {
          results = await Course.updateMany(
            { _id: { $in: ids } },
            data
          );
        }
        break;

      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid operation'
        });
    }

    res.status(200).json({
      success: true,
      data: results,
      message: `Bulk ${operation} completed successfully`
    });
  } catch (error) {
    next(error);
  }
};
