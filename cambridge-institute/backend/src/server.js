const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const http = require('http');
const socketIo = require('socket.io');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

// Connect to database
const connectDB = require('./config/database-memory');

// Route files
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const courseRoutes = require('./routes/courses');
const studentRoutes = require('./routes/students');
const adminRoutes = require('./routes/admin');

// Error handler
const errorHandler = require('./middleware/error');

// Connect to database
connectDB();

const app = express();
const server = http.createServer(app);

// Socket.io setup
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

// Middlewares
app.use(helmet());
app.use(limiter);
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false, limit: '10mb' }));

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date()
  });
});

// Error handler middleware
app.use(errorHandler);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Join user to their personal room for notifications
  socket.on('join', (userId) => {
    socket.join(`user_${userId}`);
    console.log(`User ${userId} joined their room`);
  });

  // Handle real-time updates
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });

  // Admin dashboard real-time updates
  socket.on('admin-join', () => {
    socket.join('admin_room');
    console.log('Admin joined admin room');
  });

  // Teacher dashboard real-time updates
  socket.on('teacher-join', (teacherId) => {
    socket.join(`teacher_${teacherId}`);
    console.log(`Teacher ${teacherId} joined their room`);
  });
});

// Function to send real-time notifications
const sendNotification = (userId, notification) => {
  io.to(`user_${userId}`).emit('notification', notification);
};

// Function to send admin updates
const sendAdminUpdate = (data) => {
  io.to('admin_room').emit('admin-update', data);
};

// Function to send teacher updates
const sendTeacherUpdate = (teacherId, data) => {
  io.to(`teacher_${teacherId}`).emit('teacher-update', data);
};

// Make these functions available globally
global.sendNotification = sendNotification;
global.sendAdminUpdate = sendAdminUpdate;
global.sendTeacherUpdate = sendTeacherUpdate;

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  console.log(`Socket.io server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log(`Error: ${err.message}`);
  process.exit(1);
});

module.exports = app;
