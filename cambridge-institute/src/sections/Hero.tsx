import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 border-4 border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-white rounded-lg transform rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center text-white max-w-4xl mx-auto animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
            <span className="text-sm font-medium">🎓 Estándares Internacionales</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-cambridge font-bold mb-6 leading-tight">
            Certificá tu inglés con
            <span className="block text-cambridge-gold">estándares internacionales</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
            Aprendizaje real + certificaciones reconocidas + futuro profesional garantizado
          </p>

          {/* Description */}
          <p className="text-lg mb-12 text-white/80 max-w-2xl mx-auto">
            Transformá tu futuro con el método de enseñanza más efectivo del mercado. 
            Clases dinámicas, profesores certificados y títulos internacionales que abren puertas en todo el mundo.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="btn-primary bg-white text-cambridge-blue hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-xl">
              Inscribirme Ahora
            </button>
            <button className="btn-secondary border-white text-white hover:bg-white hover:text-cambridge-blue transition-all duration-300">
              Reservar Clase Gratuita
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-cambridge-gold mb-2">+5,000</div>
              <div className="text-white/80">Alumnos graduados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cambridge-gold mb-2">15</div>
              <div className="text-white/80">Años de experiencia</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cambridge-gold mb-2">98%</div>
              <div className="text-white/80">Aprobación certificaciones</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
