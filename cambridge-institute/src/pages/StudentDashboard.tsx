import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { studentsAPI, coursesAPI } from '../services/api';

const StudentDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [studentData, setStudentData] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student data
        const studentResponse = await studentsAPI.getStudents({ search: user?.email });
        if (studentResponse.data.data.length > 0) {
          setStudentData(studentResponse.data.data[0]);
        }

        // Fetch courses
        const coursesResponse = await coursesAPI.getCourses();
        setCourses(coursesResponse.data.data);
      } catch (error) {
        console.error('Error fetching student data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.email]);

  const upcomingClasses = studentData?.nextClasses || [
    { date: 'Hoy', time: '18:00', topic: 'Advanced Writing Skills', type: 'Live Class' },
    { date: 'Mañana', time: '19:00', topic: 'Business English', type: 'Workshop' },
    { date: 'Viernes', time: '18:00', topic: 'IELTS Speaking Practice', type: 'Practice' }
  ];

  const recentAchievements = [
    { icon: '🏆', title: 'Perfect Attendance', description: `${studentData?.streak || 0} days streak` },
    { icon: '📚', title: 'Grammar Master', description: 'Completed all grammar exercises' },
    { icon: '🗣️', title: 'Confident Speaker', description: '10 speaking sessions completed' }
  ];

  const assignments = [
    { title: 'Essay: Climate Change', dueDate: '2 días', status: 'pending' },
    { title: 'Reading Comprehension', dueDate: '3 días', status: 'pending' },
    { title: 'Vocabulary Quiz', dueDate: 'Completado', status: 'completed' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="w-10 h-10 bg-cambridge-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">CI</span>
              </Link>
              <h1 className="text-xl font-cambridge font-bold text-cambridge-blue">
                Campus Virtual
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-cambridge-blue">
                🔔
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-cambridge-blue/10 rounded-full flex items-center justify-center">
                  <span>👩‍🎓</span>
                </div>
                <span className="text-sm font-medium">{studentData.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-cambridge font-bold text-cambridge-blue mb-2">
            ¡Hola, {studentData.name}! 👋
          </h2>
          <p className="text-gray-600">
            Continúa tu progreso en {studentData.course}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">📊</span>
              <span className="text-sm text-green-600 font-medium">+5% esta semana</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{studentData.progress}%</div>
            <div className="text-sm text-gray-600">Progreso del curso</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-cambridge-blue h-2 rounded-full" style={{width: `${studentData.progress}%`}}></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">🔥</span>
              <span className="text-sm text-orange-600 font-medium">¡Racha actual!</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{studentData.streak}</div>
            <div className="text-sm text-gray-600">Días seguidos</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">📚</span>
              <span className="text-sm text-cambridge-blue font-medium">75% completado</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">
              {studentData.completedLessons}/{studentData.totalLessons}
            </div>
            <div className="text-sm text-gray-600">Lecciones completadas</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">⏰</span>
              <span className="text-sm text-red-600 font-medium">Próxima clase</span>
            </div>
            <div className="text-lg font-bold text-cambridge-blue mb-1">{studentData.nextClass}</div>
            <div className="text-sm text-gray-600">{studentData.instructor}</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Navigation Tabs */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex space-x-6 border-b">
                {['overview', 'classes', 'assignments', 'progress'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 px-2 capitalize font-medium transition-colors ${
                      activeTab === tab
                        ? 'text-cambridge-blue border-b-2 border-cambridge-blue'
                        : 'text-gray-600 hover:text-cambridge-blue'
                    }`}
                  >
                    {tab === 'overview' ? 'Resumen' : 
                     tab === 'classes' ? 'Clases' :
                     tab === 'assignments' ? 'Tareas' : 'Progreso'}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="mt-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Próximas Clases</h3>
                      <div className="space-y-3">
                        {upcomingClasses.map((classItem: any, index: number) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-cambridge-blue/10 rounded-lg flex items-center justify-center">
                                <span>📅</span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-800">{classItem.topic}</p>
                                <p className="text-sm text-gray-600">{classItem.date} • {classItem.time}</p>
                              </div>
                            </div>
                            <span className="bg-cambridge-blue text-white text-xs px-3 py-1 rounded-full">
                              {classItem.type}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'classes' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Todas las Clases</h3>
                    <p className="text-gray-600">Contenido de clases en desarrollo...</p>
                  </div>
                )}

                {activeTab === 'assignments' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Tareas y Actividades</h3>
                    <div className="space-y-3">
                      {assignments.map((assignment, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-800">{assignment.title}</p>
                            <p className="text-sm text-gray-600">Fecha límite: {assignment.dueDate}</p>
                          </div>
                          <span className={`text-xs px-3 py-1 rounded-full ${
                            assignment.status === 'completed' 
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {assignment.status === 'completed' ? 'Completado' : 'Pendiente'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'progress' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Tu Progreso Detallado</h3>
                    <p className="text-gray-600">Gráficos y estadísticas en desarrollo...</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Logros Recientes</h3>
              <div className="space-y-4">
                {recentAchievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-cambridge-gold/10 rounded-lg flex items-center justify-center text-2xl">
                      {achievement.icon}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{achievement.title}</p>
                      <p className="text-xs text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Acciones Rápidas</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary text-sm">
                  Unirse a clase en vivo
                </button>
                <button className="w-full btn-secondary text-sm">
                  Ver material de estudio
                </button>
                <button className="w-full btn-secondary text-sm">
                  Practicar con ejercicios
                </button>
                <button className="w-full btn-secondary text-sm">
                  Descargar certificado
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
