import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const TeacherDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('schedule');

  const teacherData = {
    name: 'Prof. James Wilson',
    courses: ['C1 Advanced', 'IELTS Preparation'],
    totalStudents: 45,
    upcomingClasses: 3,
    pendingGrading: 12
  };

  const todaySchedule = [
    { time: '14:00', course: 'C1 Advanced', students: 12, type: 'Live Class', status: 'upcoming' },
    { time: '16:00', course: 'IELTS Speaking', students: 8, type: 'Practice Session', status: 'upcoming' },
    { time: '18:00', course: 'C1 Advanced', students: 12, type: 'Live Class', status: 'upcoming' }
  ];

  const students = [
    { name: 'María González', course: 'C1 Advanced', progress: 85, lastActivity: 'Hoy', level: 'B2+' },
    { name: 'Carlos Rodríguez', course: 'IELTS Prep', progress: 72, lastActivity: 'Ayer', level: 'B2' },
    { name: 'Ana Martínez', course: 'C1 Advanced', progress: 90, lastActivity: 'Hoy', level: 'C1' },
    { name: 'Diego Silva', course: 'IELTS Prep', progress: 68, lastActivity: '2 días', level: 'B1+' }
  ];

  const assignments = [
    { title: 'Essay: Climate Change', course: 'C1 Advanced', submissions: 8, pending: 8, dueDate: 'Hoy' },
    { title: 'Speaking Test', course: 'IELTS Prep', submissions: 5, pending: 4, dueDate: 'Mañana' },
    { title: 'Reading Comprehension', course: 'C1 Advanced', submissions: 10, pending: 0, dueDate: 'Completado' }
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
                Panel Docente
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-cambridge-blue">
                🔔
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-cambridge-blue/10 rounded-full flex items-center justify-center">
                  <span>👨‍🏫</span>
                </div>
                <span className="text-sm font-medium">{teacherData.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-cambridge font-bold text-cambridge-blue mb-2">
            ¡Bienvenido, Profesor! 👋
          </h2>
          <p className="text-gray-600">
            Gestiona tus clases y estudiantes
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">👥</span>
              <span className="text-sm text-green-600 font-medium">+3 esta semana</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{teacherData.totalStudents}</div>
            <div className="text-sm text-gray-600">Estudiantes totales</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">📚</span>
              <span className="text-sm text-cambridge-blue font-medium">Activos</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{teacherData.courses.length}</div>
            <div className="text-sm text-gray-600">Cursos asignados</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">📅</span>
              <span className="text-sm text-orange-600 font-medium">Hoy</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{teacherData.upcomingClasses}</div>
            <div className="text-sm text-gray-600">Clases programadas</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">📝</span>
              <span className="text-sm text-red-600 font-medium">Por revisar</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{teacherData.pendingGrading}</div>
            <div className="text-sm text-gray-600">Tareas pendientes</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Navigation Tabs */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex space-x-6 border-b">
                {['schedule', 'students', 'assignments', 'materials'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 px-2 capitalize font-medium transition-colors ${
                      activeTab === tab
                        ? 'text-cambridge-blue border-b-2 border-cambridge-blue'
                        : 'text-gray-600 hover:text-cambridge-blue'
                    }`}
                  >
                    {tab === 'schedule' ? 'Horario' : 
                     tab === 'students' ? 'Estudiantes' :
                     tab === 'assignments' ? 'Tareas' : 'Materiales'}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="mt-6">
                {activeTab === 'schedule' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Clases de Hoy</h3>
                    <div className="space-y-3">
                      {todaySchedule.map((classItem, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-cambridge-blue/10 rounded-lg flex items-center justify-center">
                              <span>🕐</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-800">{classItem.course}</p>
                              <p className="text-sm text-gray-600">{classItem.time} • {classItem.students} estudiantes</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="bg-cambridge-blue text-white text-xs px-3 py-1 rounded-full">
                              {classItem.type}
                            </span>
                            <button className="btn-primary text-sm px-4 py-2">
                              Iniciar clase
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'students' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Mis Estudiantes</h3>
                    <div className="space-y-3">
                      {students.map((student, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-cambridge-blue/10 rounded-full flex items-center justify-center">
                              <span>👤</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-800">{student.name}</p>
                              <p className="text-sm text-gray-600">{student.course} • Nivel {student.level}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-sm text-gray-600">Progreso:</span>
                              <span className="text-sm font-medium text-cambridge-blue">{student.progress}%</span>
                            </div>
                            <p className="text-xs text-gray-500">Últ. actividad: {student.lastActivity}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'assignments' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Tareas por Revisar</h3>
                    <div className="space-y-3">
                      {assignments.map((assignment, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-800">{assignment.title}</p>
                            <p className="text-sm text-gray-600">{assignment.course} • Entrega: {assignment.dueDate}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-600">
                              {assignment.submissions} entregadas
                            </span>
                            {assignment.pending > 0 && (
                              <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                                {assignment.pending} pendientes
                              </span>
                            )}
                            <button className="btn-primary text-sm px-4 py-2">
                              Revisar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'materials' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Materiales de Estudio</h3>
                    <p className="text-gray-600">Gestiona tus materiales de enseñanza...</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Acciones Rápidas</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary text-sm">
                  📅 Programar nueva clase
                </button>
                <button className="w-full btn-secondary text-sm">
                  📝 Crear tarea
                </button>
                <button className="w-full btn-secondary text-sm">
                  📊 Ver reportes
                </button>
                <button className="w-full btn-secondary text-sm">
                  💬 Enviar mensaje
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Actividad Reciente</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm">
                    ✓
                  </div>
                  <div>
                    <p className="text-sm text-gray-800">María González completó el ensayo</p>
                    <p className="text-xs text-gray-500">Hace 2 horas</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm">
                    📚
                  </div>
                  <div>
                    <p className="text-sm text-gray-800">Nuevo material subido a C1 Advanced</p>
                    <p className="text-xs text-gray-500">Hace 4 horas</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-sm">
                    ⭐
                  </div>
                  <div>
                    <p className="text-sm text-gray-800">Carlos obtuvo 95% en el quiz</p>
                    <p className="text-xs text-gray-500">Ayer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
