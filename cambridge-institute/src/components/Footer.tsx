import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Cursos', href: '#courses' },
    { name: 'Certificaciones', href: '#certifications' },
    { name: 'Método', href: '#method' },
    { name: 'Nosotros', href: '#about' },
    { name: 'Testimonios', href: '#testimonials' },
    { name: 'Contacto', href: '#contact' }
  ];

  const courses = [
    'Inglés para Niños',
    'Inglés para Adolescentes',
    'Inglés para Adultos',
    'Inglés Empresarial',
    'Preparación Cambridge',
    'Preparación IELTS'
  ];

  const certifications = [
    'B2 First',
    'C1 Advanced', 
    'C2 Proficiency',
    'IELTS Academic',
    'IELTS General',
    'TOEFL'
  ];

  const contactInfo = {
    phone: '+54 11 1234-5678',
    whatsapp: '+54 9 11 1234-5678',
    email: 'info@cambridgeinstitute.edu',
    address: 'Av. Corrientes 1234, C1043 CABA, Argentina',
    hours: 'Lunes a Viernes: 9:00 - 18:00hs\nSábados: 9:00 - 13:00hs'
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' }
  ];

  return (
    <footer className="bg-cambridge-dark text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-cambridge-gold rounded-lg flex items-center justify-center">
                  <span className="text-cambridge-dark font-bold text-xl">CI</span>
                </div>
                <div>
                  <h3 className="text-xl font-cambridge font-bold">Cambridge Institute</h3>
                  <p className="text-gray-400 text-sm">English Excellence Since 2009</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Transformamos vidas a través de la educación del inglés de excelencia. 
                Con más de 15 años de experiencia, hemos formado a más de 5,000 profesionales 
                que hoy triunfan en el mundo.
              </p>

              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-cambridge-blue/20 hover:bg-cambridge-gold hover:text-cambridge-dark rounded-full flex items-center justify-center transition-all duration-300"
                    aria-label={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-cambridge font-bold mb-6">Enlaces Rápidos</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-cambridge-gold transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses */}
            <div>
              <h4 className="text-lg font-cambridge font-bold mb-6">Cursos</h4>
              <ul className="space-y-3">
                {courses.map((course, index) => (
                  <li key={index}>
                    <a
                      href="#courses"
                      className="text-gray-300 hover:text-cambridge-gold transition-colors duration-300 text-sm"
                    >
                      {course}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-cambridge font-bold mb-6">Contacto</h4>
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="text-cambridge-gold mr-3">📞</span>
                  <div>
                    <p className="text-gray-300 text-sm">{contactInfo.phone}</p>
                    <p className="text-gray-400 text-xs">WhatsApp: {contactInfo.whatsapp}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-cambridge-gold mr-3">📧</span>
                  <p className="text-gray-300 text-sm">{contactInfo.email}</p>
                </div>
                
                <div className="flex items-start">
                  <span className="text-cambridge-gold mr-3">📍</span>
                  <p className="text-gray-300 text-sm">{contactInfo.address}</p>
                </div>
                
                <div className="flex items-start">
                  <span className="text-cambridge-gold mr-3">🕐</span>
                  <p className="text-gray-300 text-sm whitespace-pre-line">{contactInfo.hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-cambridge-blue/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Cambridge Institute. Todos los derechos reservados.
            </div>
            
            <div className="flex flex-wrap items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-cambridge-gold transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-cambridge-gold transition-colors">
                Términos y Condiciones
              </a>
              <a href="#" className="text-gray-400 hover:text-cambridge-gold transition-colors">
                Política de Devolución
              </a>
              <a href="#" className="text-gray-400 hover:text-cambridge-gold transition-colors">
                Preguntas Frecuentes
              </a>
            </div>
          </div>
        </div>

        {/* Certifications Badge */}
        <div className="border-t border-cambridge-blue/20 py-6">
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-4">
              Centro Oficial de Preparación Cambridge | Miembro de EnglishUK | Certificado ISO 9001
            </p>
            <div className="flex justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🏆</span>
                <span className="text-gray-400 text-sm">Cambridge Assessment</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🎓</span>
                <span className="text-gray-400 text-sm">British Council</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🌍</span>
                <span className="text-gray-400 text-sm">IELTS Official</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
