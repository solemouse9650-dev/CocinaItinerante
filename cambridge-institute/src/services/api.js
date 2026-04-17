import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
  updateDetails: (userData) => api.put('/auth/updatedetails', userData),
  updatePassword: (passwordData) => api.put('/auth/updatepassword', passwordData),
  forgotPassword: (email) => api.post('/auth/forgotpassword', { email }),
  resetPassword: (token, password) => api.put(`/auth/resetpassword/${token}`, { password }),
  logout: () => api.get('/auth/logout'),
};

// Users API
export const usersAPI = {
  getUsers: (params) => api.get('/users', { params }),
  getUser: (id) => api.get(`/users/${id}`),
  createUser: (userData) => api.post('/users', userData),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
  getUserStats: () => api.get('/users/stats'),
  toggleUserStatus: (id) => api.patch(`/users/${id}/toggle`),
};

// Courses API
export const coursesAPI = {
  getCourses: (params) => api.get('/courses', { params }),
  getCourse: (id) => api.get(`/courses/${id}`),
  createCourse: (courseData) => api.post('/courses', courseData),
  updateCourse: (id, courseData) => api.put(`/courses/${id}`, courseData),
  deleteCourse: (id) => api.delete(`/courses/${id}`),
  getCourseStats: () => api.get('/courses/stats'),
  addStudentToCourse: (courseId, studentId) => 
    api.post(`/courses/${courseId}/students`, { studentId }),
  removeStudentFromCourse: (courseId, studentId) => 
    api.delete(`/courses/${courseId}/students/${studentId}`),
};

// Students API
export const studentsAPI = {
  getStudents: (params) => api.get('/students', { params }),
  getStudent: (id) => api.get(`/students/${id}`),
  updateStudent: (id, studentData) => api.put(`/students/${id}`, studentData),
  getStudentStats: () => api.get('/students/stats'),
  addGrade: (studentId, gradeData) => 
    api.post(`/students/${studentId}/grades`, gradeData),
  addAttendance: (studentId, attendanceData) => 
    api.post(`/students/${studentId}/attendance`, attendanceData),
  addNote: (studentId, noteData) => 
    api.post(`/students/${studentId}/notes`, noteData),
  updateProgress: (studentId, progressData) => 
    api.put(`/students/${studentId}/progress`, progressData),
};

// Admin API
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getRecentActivity: () => api.get('/admin/activity'),
  sendNotification: (notificationData) => 
    api.post('/admin/notifications', notificationData),
  getAllContent: (params) => api.get('/admin/content', { params }),
  updateContent: (id, contentData) => 
    api.put(`/admin/content/${id}`, contentData),
  getSystemHealth: () => api.get('/admin/health'),
  getSystemLogs: (params) => api.get('/admin/logs', { params }),
  bulkOperation: (operationData) => 
    api.post('/admin/bulk', operationData),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
