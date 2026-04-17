const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Private
exports.getCourses = async (req, res, next) => {
  try {
    let query = { isActive: true };
    
    // Filter by level
    if (req.query.level) {
      query.level = req.query.level;
    }
    
    // Filter by modality
    if (req.query.modality) {
      query.modality = req.query.modality;
    }
    
    // Search
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    const courses = await Course.find(query)
      .populate('teacher', 'name email')
      .populate('students', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Private
exports.getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('teacher', 'name email')
      .populate('students', 'name email');

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.status(200).json({
      success: true,
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create course
// @route   POST /api/courses
// @access  Private/Admin
exports.createCourse = async (req, res, next) => {
  try {
    const courseData = req.body;
    
    // Verify teacher exists and has teacher role
    const teacher = await User.findById(courseData.teacher);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(400).json({
        success: false,
        message: 'Invalid teacher assigned'
      });
    }

    const course = await Course.create(courseData);

    const populatedCourse = await Course.findById(course._id)
      .populate('teacher', 'name email');

    res.status(201).json({
      success: true,
      data: populatedCourse
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private/Admin
exports.updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // If teacher is being updated, verify new teacher
    if (req.body.teacher && req.body.teacher !== course.teacher.toString()) {
      const teacher = await User.findById(req.body.teacher);
      if (!teacher || teacher.role !== 'teacher') {
        return res.status(400).json({
          success: false,
          message: 'Invalid teacher assigned'
        });
      }
    }

    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('teacher', 'name email')
     .populate('students', 'name email');

    res.status(200).json({
      success: true,
      data: updatedCourse
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private/Admin
exports.deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Soft delete - deactivate course
    course.isActive = false;
    await course.save();

    res.status(200).json({
      success: true,
      message: 'Course deactivated successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add student to course
// @route   POST /api/courses/:id/students
// @access  Private/Admin
exports.addStudentToCourse = async (req, res, next) => {
  try {
    const { studentId } = req.body;
    
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    const student = await User.findById(studentId);
    if (!student || student.role !== 'student') {
      return res.status(400).json({
        success: false,
        message: 'Invalid student'
      });
    }

    // Check if student is already in course
    if (course.students.includes(studentId)) {
      return res.status(400).json({
        success: false,
        message: 'Student already enrolled in this course'
      });
    }

    // Check if course is full
    if (course.students.length >= course.maxStudents) {
      return res.status(400).json({
        success: false,
        message: 'Course is full'
      });
    }

    course.students.push(studentId);
    await course.save();

    const updatedCourse = await Course.findById(req.params.id)
      .populate('teacher', 'name email')
      .populate('students', 'name email');

    res.status(200).json({
      success: true,
      data: updatedCourse,
      message: 'Student added to course successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove student from course
// @route   DELETE /api/courses/:id/students/:studentId
// @access  Private/Admin
exports.removeStudentFromCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Remove student from course
    course.students = course.students.filter(
      student => student.toString() !== req.params.studentId
    );
    await course.save();

    const updatedCourse = await Course.findById(req.params.id)
      .populate('teacher', 'name email')
      .populate('students', 'name email');

    res.status(200).json({
      success: true,
      data: updatedCourse,
      message: 'Student removed from course successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get course statistics
// @route   GET /api/courses/stats
// @access  Private/Admin
exports.getCourseStats = async (req, res, next) => {
  try {
    const totalCourses = await Course.countDocuments({ isActive: true });
    const activeCourses = await Course.countDocuments({ isActive: true });
    
    // Students per course
    const coursesWithStudents = await Course.find({ isActive: true })
      .populate('students');
    
    const totalEnrollments = coursesWithStudents.reduce(
      (total, course) => total + course.students.length, 0
    );
    
    // Courses by level
    const coursesByLevel = await Course.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$level', count: { $sum: 1 } } }
    ]);

    // Courses by modality
    const coursesByModality = await Course.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$modality', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalCourses,
        activeCourses,
        totalEnrollments,
        averageStudentsPerCourse: totalCourses > 0 ? Math.round(totalEnrollments / totalCourses) : 0,
        coursesByLevel,
        coursesByModality
      }
    });
  } catch (error) {
    next(error);
  }
};
