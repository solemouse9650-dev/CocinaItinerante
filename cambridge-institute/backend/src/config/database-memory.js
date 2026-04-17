// In-memory database for demonstration purposes
// In production, replace this with real MongoDB connection

const users = [];
const courses = [];
const students = [];
const notifications = [];
const contents = [];

let nextUserId = 1;
let nextCourseId = 1;
let nextStudentId = 1;
let nextNotificationId = 1;
let nextContentId = 1;

// Mock data for demonstration
const mockData = {
  users: [
    {
      _id: '507f1f77bcf86cd799439011',
      name: 'Admin User',
      email: 'admin@cambridge.edu',
      role: 'admin',
      isActive: true,
      createdAt: new Date(),
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi' // 'password'
    },
    {
      _id: '507f1f77bcf86cd799439012',
      name: 'Teacher Demo',
      email: 'teacher@cambridge.edu',
      role: 'teacher',
      isActive: true,
      createdAt: new Date(),
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
    },
    {
      _id: '507f1f77bcf86cd799439013',
      name: 'Student Demo',
      email: 'student@cambridge.edu',
      role: 'student',
      isActive: true,
      createdAt: new Date(),
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
    }
  ],
  courses: [
    {
      _id: '507f1f77bcf86cd799439021',
      name: 'C1 Advanced',
      description: 'Advanced English course for proficient speakers',
      level: 'C1',
      modality: 'online',
      duration: '6 months',
      price: 299,
      teacher: '507f1f77bcf86cd799439012',
      students: ['507f1f77bcf86cd799439013'],
      schedule: [
        { day: 'Monday', startTime: '18:00', endTime: '20:00' },
        { day: 'Wednesday', startTime: '18:00', endTime: '20:00' }
      ],
      isActive: true,
      maxStudents: 20,
      createdAt: new Date()
    },
    {
      _id: '507f1f77bcf86cd799439022',
      name: 'B2 First',
      description: 'Upper-intermediate English course',
      level: 'B2',
      modality: 'presencial',
      duration: '4 months',
      price: 199,
      teacher: '507f1f77bcf86cd799439012',
      students: [],
      schedule: [
        { day: 'Tuesday', startTime: '19:00', endTime: '21:00' },
        { day: 'Thursday', startTime: '19:00', endTime: '21:00' }
      ],
      isActive: true,
      maxStudents: 15,
      createdAt: new Date()
    }
  ],
  students: [
    {
      _id: '507f1f77bcf86cd799439031',
      user: '507f1f77bcf86cd799439013',
      currentCourse: '507f1f77bcf86cd799439021',
      level: 'C1',
      progress: 75,
      attendance: [
        { date: new Date(), status: 'present', course: '507f1f77bcf86cd799439021' }
      ],
      grades: [
        { assignment: 'Essay 1', score: 85, course: '507f1f77bcf86cd799439021', date: new Date() }
      ],
      notes: [],
      completedCourses: [],
      nextClasses: [],
      notifications: [],
      streak: 15,
      lastActivity: new Date(),
      totalHours: 120,
      createdAt: new Date()
    }
  ]
};

// Initialize mock data
users.push(...mockData.users);
courses.push(...mockData.courses);
students.push(...mockData.students);

const connectDB = async () => {
  console.log('In-memory database initialized (for demonstration)');
  console.log('Mock data loaded');
  return Promise.resolve();
};

// Helper functions for database operations
const findUser = (query) => {
  if (query._id) {
    return users.find(user => user._id === query._id);
  }
  if (query.email) {
    return users.find(user => user.email === query.email);
  }
  return null;
};

const findUsers = (query = {}) => {
  let result = [...users];
  
  if (query.role) {
    result = result.filter(user => user.role === query.role);
  }
  
  if (query.isActive !== undefined) {
    result = result.filter(user => user.isActive === query.isActive);
  }
  
  if (query.$or) {
    result = result.filter(user => {
      return query.$or.some(condition => {
        if (condition.name && user.name.toLowerCase().includes(condition.name.$options === 'i' ? condition.name.$regex.toLowerCase() : condition.name.$regex)) {
          return true;
        }
        if (condition.email && user.email.toLowerCase().includes(condition.email.$options === 'i' ? condition.email.$regex.toLowerCase() : condition.email.$regex)) {
          return true;
        }
        return false;
      });
    });
  }
  
  return result;
};

const createUser = (userData) => {
  const newUser = {
    _id: `507f1f77bcf86cd799439${nextUserId++}`,
    ...userData,
    createdAt: new Date(),
    isActive: true
  };
  users.push(newUser);
  return newUser;
};

const findCourses = (query = {}) => {
  let result = [...courses];
  
  if (query.isActive !== undefined) {
    result = result.filter(course => course.isActive === query.isActive);
  }
  
  if (query.level) {
    result = result.filter(course => course.level === query.level);
  }
  
  if (query.modality) {
    result = result.filter(course => course.modality === query.modality);
  }
  
  return result;
};

const findCourse = (id) => {
  return courses.find(course => course._id === id);
};

const createCourse = (courseData) => {
  const newCourse = {
    _id: `507f1f77bcf86cd799439${nextCourseId++}`,
    ...courseData,
    students: courseData.students || [],
    isActive: true,
    createdAt: new Date()
  };
  courses.push(newCourse);
  return newCourse;
};

const findStudents = (query = {}) => {
  let result = [...students];
  
  if (query.user) {
    if (query.user.$in) {
      result = result.filter(student => query.user.$in.includes(student.user));
    } else {
      result = result.filter(student => student.user === query.user);
    }
  }
  
  return result;
};

const findStudent = (id) => {
  return students.find(student => student._id === id);
};

const updateStudent = (id, updateData) => {
  const index = students.findIndex(student => student._id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updateData };
    return students[index];
  }
  return null;
};

const createNotification = (notificationData) => {
  const newNotification = {
    _id: `507f1f77bcf86cd799439${nextNotificationId++}`,
    ...notificationData,
    read: false,
    createdAt: new Date()
  };
  notifications.push(newNotification);
  return newNotification;
};

const findNotifications = (query = {}) => {
  let result = [...notifications];
  
  if (query.recipient) {
    result = result.filter(notif => notif.recipient === query.recipient);
  }
  
  return result;
};

module.exports = {
  connectDB,
  // User operations
  findUser,
  findUsers,
  createUser,
  // Course operations
  findCourses,
  findCourse,
  createCourse,
  // Student operations
  findStudents,
  findStudent,
  updateStudent,
  // Notification operations
  createNotification,
  findNotifications,
  // Direct access to arrays for complex operations
  users,
  courses,
  students,
  notifications
};
