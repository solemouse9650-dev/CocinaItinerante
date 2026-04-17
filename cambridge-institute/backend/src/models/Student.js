const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  currentCourse: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  },
  level: {
    type: String,
    enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    default: 'A1'
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  attendance: [{
    date: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'late'],
      required: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    }
  }],
  grades: [{
    assignment: {
      type: String,
      required: true
    },
    score: {
      type: Number,
      min: 0,
      max: 100,
      required: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    date: {
      type: Date,
      default: Date.now
    },
    feedback: String
  }],
  notes: [{
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    content: {
      type: String,
      required: true,
      maxlength: [500, 'Note cannot be more than 500 characters']
    },
    date: {
      type: Date,
      default: Date.now
    },
    type: {
      type: String,
      enum: ['progress', 'behavior', 'achievement', 'concern'],
      default: 'progress'
    }
  }],
  completedCourses: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    completionDate: {
      type: Date,
      required: true
    },
    finalGrade: {
      type: Number,
      min: 0,
      max: 100
    },
    certificate: {
      type: String,
      default: ''
    }
  }],
  nextClasses: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    topic: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['regular', 'exam', 'workshop', 'makeup'],
      default: 'regular'
    }
  }],
  notifications: [{
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['info', 'warning', 'success', 'error'],
      default: 'info'
    },
    read: {
      type: Boolean,
      default: false
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  streak: {
    type: Number,
    default: 0,
    min: 0
  },
  lastActivity: {
    type: Date,
    default: Date.now
  },
  totalHours: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

// Virtual for attendance rate
studentSchema.virtual('attendanceRate').get(function() {
  if (this.attendance.length === 0) return 0;
  const presentCount = this.attendance.filter(a => a.status === 'present').length;
  return Math.round((presentCount / this.attendance.length) * 100);
});

// Virtual for average grade
studentSchema.virtual('averageGrade').get(function() {
  if (this.grades.length === 0) return 0;
  const total = this.grades.reduce((sum, grade) => sum + grade.score, 0);
  return Math.round(total / this.grades.length);
});

module.exports = mongoose.model('Student', studentSchema);
