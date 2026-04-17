const Student = require('../models/Student');
const User = require('../models/User');
const Course = require('../models/Course');
const Notification = require('../models/Notification');

// @desc    Get all students
// @route   GET /api/students
// @access  Private/Admin/Teacher
exports.getStudents = async (req, res, next) => {
  try {
    let query = {};
    
    // If teacher, only get students from their courses
    if (req.user.role === 'teacher') {
      const teacherCourses = await Course.find({ teacher: req.user._id });
      const studentIds = teacherCourses.reduce((ids, course) => {
        return [...ids, ...course.students];
      }, []);
      query.user = { $in: studentIds };
    }

    // Filter by course
    if (req.query.course) {
      const course = await Course.findById(req.query.course);
      if (course) {
        query.user = { $in: course.students };
      }
    }

    // Search by name
    if (req.query.search) {
      const users = await User.find({
        name: { $regex: req.query.search, $options: 'i' },
        role: 'student'
      }).select('_id');
      query.user = { $in: users.map(u => u._id) };
    }

    const students = await Student.find(query)
      .populate('user', 'name email createdAt')
      .populate('currentCourse', 'name level')
      .sort({ 'lastActivity': -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Private
exports.getStudent = async (req, res, next) => {
  try {
    let student = await Student.findById(req.params.id)
      .populate('user', 'name email createdAt')
      .populate('currentCourse', 'name level teacher schedule')
      .populate('grades.course', 'name')
      .populate('attendance.course', 'name')
      .populate('notes.teacher', 'name')
      .populate('completedCourses.course', 'name');

    // Check permissions
    if (req.user.role === 'teacher') {
      const teacherCourses = await Course.find({ teacher: req.user._id });
      const hasAccess = teacherCourses.some(course => 
        course.students.includes(student.user._id)
      );
      
      if (!hasAccess) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to access this student'
        });
      }
    }

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update student
// @route   PUT /api/students/:id
// @access  Private/Admin/Teacher
exports.updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    // Check permissions for teachers
    if (req.user.role === 'teacher') {
      const teacherCourses = await Course.find({ teacher: req.user._id });
      const hasAccess = teacherCourses.some(course => 
        course.students.includes(student.user._id)
      );
      
      if (!hasAccess) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to update this student'
        });
      }
    }

    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('user', 'name email')
     .populate('currentCourse', 'name level');

    res.status(200).json({
      success: true,
      data: updatedStudent
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add grade to student
// @route   POST /api/students/:id/grades
// @access  Private/Admin/Teacher
exports.addGrade = async (req, res, next) => {
  try {
    const { assignment, score, course, feedback } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    // Check permissions for teachers
    if (req.user.role === 'teacher') {
      const courseDoc = await Course.findById(course);
      if (!courseDoc || courseDoc.teacher.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to add grade for this course'
        });
      }
    }

    student.grades.push({
      assignment,
      score,
      course,
      feedback,
      date: new Date()
    });

    await student.save();

    // Send notification to student
    await Notification.create({
      title: 'New Grade Posted',
      message: `You received a new grade for ${assignment}: ${score}%`,
      type: 'info',
      recipient: student.user,
      sender: req.user._id
    });

    res.status(201).json({
      success: true,
      data: student,
      message: 'Grade added successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add attendance record
// @route   POST /api/students/:id/attendance
// @access  Private/Admin/Teacher
exports.addAttendance = async (req, res, next) => {
  try {
    const { date, status, course } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    // Check permissions for teachers
    if (req.user.role === 'teacher') {
      const courseDoc = await Course.findById(course);
      if (!courseDoc || courseDoc.teacher.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to mark attendance for this course'
        });
      }
    }

    // Check if attendance already exists for this date and course
    const existingAttendance = student.attendance.find(
      a => a.date.toDateString() === new Date(date).toDateString() && 
           a.course.toString() === course
    );

    if (existingAttendance) {
      existingAttendance.status = status;
    } else {
      student.attendance.push({
        date: new Date(date),
        status,
        course
      });
    }

    await student.save();

    res.status(201).json({
      success: true,
      data: student,
      message: 'Attendance recorded successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add note to student
// @route   POST /api/students/:id/notes
// @access  Private/Admin/Teacher
exports.addNote = async (req, res, next) => {
  try {
    const { content, type } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    student.notes.push({
      teacher: req.user._id,
      content,
      type: type || 'progress',
      date: new Date()
    });

    await student.save();

    res.status(201).json({
      success: true,
      data: student,
      message: 'Note added successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update student progress
// @route   PUT /api/students/:id/progress
// @access  Private/Admin/Teacher
exports.updateProgress = async (req, res, next) => {
  try {
    const { progress, level } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    if (progress !== undefined) {
      student.progress = Math.min(100, Math.max(0, progress));
    }

    if (level) {
      student.level = level;
    }

    student.lastActivity = new Date();
    await student.save();

    res.status(200).json({
      success: true,
      data: student,
      message: 'Progress updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get student statistics
// @route   GET /api/students/stats
// @access  Private/Admin
exports.getStudentStats = async (req, res, next) => {
  try {
    const totalStudents = await Student.countDocuments();
    
    // Students by level
    const studentsByLevel = await Student.aggregate([
      { $group: { _id: '$level', count: { $sum: 1 } } }
    ]);

    // Average progress
    const avgProgress = await Student.aggregate([
      { $group: { _id: null, avgProgress: { $avg: '$progress' } } }
    ]);

    // Active students (last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const activeStudents = await Student.countDocuments({
      lastActivity: { $gte: thirtyDaysAgo }
    });

    // Students with courses
    const studentsWithCourses = await Student.countDocuments({
      currentCourse: { $exists: true, $ne: null }
    });

    res.status(200).json({
      success: true,
      data: {
        totalStudents,
        studentsByLevel,
        averageProgress: avgProgress[0]?.avgProgress || 0,
        activeStudents,
        studentsWithCourses
      }
    });
  } catch (error) {
    next(error);
  }
};
