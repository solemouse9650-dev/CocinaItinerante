import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isDashboardRoute = location.pathname.startsWith('/dashboard');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg py-2' : (isDashboardRoute ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4')
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="w-10 h-10 bg-cambridge-blue rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">CI</span>
              </div>
              <span className="text-xl font-cambridge font-bold text-cambridge-blue">
                Cambridge Institute
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {isDashboardRoute ? (
              // Dashboard menu
              <>
                <span className="text-gray-600">
                  Bienvenido, <span className="font-semibold text-cambridge-blue">{user?.name}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              // Landing page menu
              <>
                <a href="#courses" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                  Cursos
                </a>
                <a href="#certifications" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                  Certificaciones
                </a>
                <a href="#method" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                  Método
                </a>
                <a href="#about" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                  Nosotros
                </a>
                {isAuthenticated ? (
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="btn-primary text-sm"
                  >
                    Campus Virtual
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => navigate('/login')}
                      className="btn-secondary text-sm"
                    >
                      Ingresar
                    </button>
                    <button className="btn-primary text-sm">
                      Inscribirme
                    </button>
                  </>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 bg-white rounded-lg shadow-lg">
            <div className="flex flex-col space-y-4 px-4">
              <a href="#courses" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                Cursos
              </a>
              <a href="#certifications" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                Certificaciones
              </a>
              <a href="#method" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                Método
              </a>
              <a href="#about" className="text-gray-700 hover:text-cambridge-blue transition-colors">
                Nosotros
              </a>
              <button className="btn-secondary text-sm">
                Ingresar
              </button>
              <button className="btn-primary text-sm">
                Inscribirme
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
