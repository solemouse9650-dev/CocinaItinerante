import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const adminStats = {
    totalStudents: 5234,
    totalTeachers: 45,
    totalCourses: 12,
    monthlyRevenue: 124500,
    newStudents: 156,
    completionRate: 87
  };

  const recentUsers = [
    { name: 'María González', email: 'maria@email.com', role: 'Estudiante', registrationDate: 'Hoy', status: 'active' },
    { name: 'John Smith', email: 'john@email.com', role: 'Estudiante', registrationDate: 'Ayer', status: 'active' },
    { name: 'Laura García', email: 'laura@email.com', role: 'Docente', registrationDate: '2 días', status: 'pending' },
    { name: 'Carlos Ruiz', email: 'carlos@email.com', role: 'Estudiante', registrationDate: '3 días', status: 'active' }
  ];

  const systemAlerts = [
    { type: 'warning', message: '3 servidores con uso elevado', time: 'Hace 15 min' },
    { type: 'info', message: 'Backup completado exitosamente', time: 'Hace 1 hora' },
    { type: 'error', message: 'Error en pasarela de pago', time: 'Hace 2 horas' },
    { type: 'success', message: '50 nuevos estudiantes esta semana', time: 'Hace 3 horas' }
  ];

  const courses = [
    { name: 'C1 Advanced', students: 234, teachers: 3, completionRate: 92, status: 'active' },
    { name: 'IELTS Preparation', students: 189, teachers: 2, completionRate: 88, status: 'active' },
    { name: 'B2 First', students: 312, teachers: 4, completionRate: 85, status: 'active' },
    { name: 'Business English', students: 156, teachers: 2, completionRate: 79, status: 'inactive' }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return '⚠️';
      case 'error': return '❌';
      case 'success': return '✅';
      default: return 'ℹ️';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      case 'success': return 'bg-green-100 text-green-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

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
                Panel Administrativo
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-cambridge-blue">
                🔔
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-cambridge-blue/10 rounded-full flex items-center justify-center">
                  <span>👨‍💼</span>
                </div>
                <span className="text-sm font-medium">Administrador</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-cambridge font-bold text-cambridge-blue mb-2">
            Panel de Control Administrativo
          </h2>
          <p className="text-gray-600">
            Gestiona toda la plataforma desde un solo lugar
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">👥</span>
              <span className="text-sm text-green-600 font-medium">+12%</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{adminStats.totalStudents.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Estudiantes</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">👨‍🏫</span>
              <span className="text-sm text-cambridge-blue font-medium">Estable</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{adminStats.totalTeachers}</div>
            <div className="text-sm text-gray-600">Docentes</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">📚</span>
              <span className="text-sm text-green-600 font-medium">+2</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{adminStats.totalCourses}</div>
            <div className="text-sm text-gray-600">Cursos</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">💰</span>
              <span className="text-sm text-green-600 font-medium">+18%</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">${adminStats.monthlyRevenue.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Ingresos mensuales</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">🆕</span>
              <span className="text-sm text-orange-600 font-medium">Este mes</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{adminStats.newStudents}</div>
            <div className="text-sm text-gray-600">Nuevos estudiantes</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">📈</span>
              <span className="text-sm text-green-600 font-medium">+3%</span>
            </div>
            <div className="text-2xl font-bold text-cambridge-blue mb-1">{adminStats.completionRate}%</div>
            <div className="text-sm text-gray-600">Tasa de finalización</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Navigation Tabs */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex space-x-6 border-b">
                {['overview', 'users', 'courses', 'financial'].map((tab) => (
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
                     tab === 'users' ? 'Usuarios' :
                     tab === 'courses' ? 'Cursos' : 'Finanzas'}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="mt-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Cursos Activos</h3>
                      <div className="space-y-3">
                        {courses.map((course, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-cambridge-blue/10 rounded-lg flex items-center justify-center">
                                <span>📚</span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-800">{course.name}</p>
                                <p className="text-sm text-gray-600">
                                  {course.students} estudiantes • {course.teachers} docentes
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-sm text-gray-600">Finalización:</span>
                                <span className="text-sm font-medium text-cambridge-blue">{course.completionRate}%</span>
                              </div>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                course.status === 'active' 
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}>
                                {course.status === 'active' ? 'Activo' : 'Inactivo'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'users' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Usuarios Recientes</h3>
                    <div className="space-y-3">
                      {recentUsers.map((user, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-cambridge-blue/10 rounded-full flex items-center justify-center">
                              <span>👤</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-800">{user.name}</p>
                              <p className="text-sm text-gray-600">{user.email}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs bg-cambridge-blue/10 text-cambridge-blue px-2 py-1 rounded-full">
                              {user.role}
                            </span>
                            <p className="text-xs text-gray-500 mt-1">{user.registrationDate}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'courses' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Gestión de Cursos</h3>
                    <p className="text-gray-600">Panel de gestión de cursos en desarrollo...</p>
                  </div>
                )}

                {activeTab === 'financial' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Reportes Financieros</h3>
                    <p className="text-gray-600">Panel financiero en desarrollo...</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* System Alerts */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Alertas del Sistema</h3>
              <div className="space-y-3">
                {systemAlerts.map((alert, index) => (
                  <div key={index} className={`p-3 rounded-lg ${getAlertColor(alert.type)}`}>
                    <div className="flex items-start space-x-2">
                      <span>{getAlertIcon(alert.type)}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{alert.message}</p>
                        <p className="text-xs opacity-75">{alert.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Acciones Administrativas</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary text-sm">
                  👥 Gestionar usuarios
                </button>
                <button className="w-full btn-secondary text-sm">
                  📚 Crear nuevo curso
                </button>
                <button className="w-full btn-secondary text-sm">
                  💳 Ver reportes financieros
                </button>
                <button className="w-full btn-secondary text-sm">
                  ⚙️ Configuración del sistema
                </button>
                <button className="w-full btn-secondary text-sm">
                  📊 Generar reportes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
