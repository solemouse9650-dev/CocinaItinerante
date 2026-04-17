const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide course name'],
    trim: true,
    maxlength: [100, 'Course name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide course description'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  level: {
    type: String,
    required: [true, 'Please provide course level'],
    enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  },
  modality: {
    type: String,
    required: [true, 'Please provide course modality'],
    enum: ['online', 'presencial', 'híbrido']
  },
  duration: {
    type: String,
    required: [true, 'Please provide course duration']
  },
  price: {
    type: Number,
    required: [true, 'Please provide course price'],
    min: [0, 'Price cannot be negative']
  },
  image: {
    type: String,
    default: ''
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  schedule: [{
    day: {
      type: String,
      required: true,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    startTime: {
      type: String,
      required: true
    },
    endTime: {
      type: String,
      required: true
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  maxStudents: {
    type: Number,
    default: 20,
    min: [1, 'Max students must be at least 1']
  },
  tags: [{
    type: String,
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Virtual for student count
courseSchema.virtual('studentCount').get(function() {
  return this.students.length;
});

// Virtual for available spots
courseSchema.virtual('availableSpots').get(function() {
  return this.maxStudents - this.students.length;
});

module.exports = mongoose.model('Course', courseSchema);
