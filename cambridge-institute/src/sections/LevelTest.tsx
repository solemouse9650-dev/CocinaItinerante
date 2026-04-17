import React, { useState } from 'react';

const LevelTest: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredTime: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <section className="py-20 bg-gradient-to-r from-cambridge-blue to-cambridge-light">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl shadow-2xl p-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-cambridge font-bold text-cambridge-blue mb-4">
                ¡Test de Nivel Agendado!
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Nos comunicaremos contigo a la brevedad para coordinar tu evaluación gratuita.
              </p>
              <div className="bg-cambridge-blue/10 rounded-lg p-6">
                <p className="text-cambridge-blue font-medium">
                  📅 Te contactaremos dentro de 24 horas hábiles
                </p>
                <p className="text-cambridge-blue font-medium mt-2">
                  📧 Revisa tu email: {formData.email}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-r from-cambridge-blue to-cambridge-light">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white">
              <h2 className="text-4xl font-cambridge font-bold mb-6 animate-fade-in">
                Test de Nivel <span className="text-cambridge-gold">Gratis</span>
              </h2>
              <p className="text-xl mb-8 animate-slide-up">
                Descubrí tu nivel actual de inglés con nuestra evaluación profesional y personalizada.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-cambridge-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-cambridge-blue text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Evaluación Completa</h3>
                    <p className="text-white/90">Gramática, vocabulario, comprensión auditiva y expresión oral</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-cambridge-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-cambridge-blue text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Resultados Inmediatos</h3>
                    <p className="text-white/90">Recibe tu nivel y recomendaciones al instante</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-cambridge-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-cambridge-blue text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Sin Compromiso</h3>
                    <p className="text-white/90">Evaluación gratuita sin obligación de inscribirte</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="font-bold text-lg mb-3">¿Qué incluye el test?</h3>
                <ul className="space-y-2 text-white/90">
                  <li className="flex items-center space-x-2">
                    <span className="text-cambridge-gold">•</span>
                    <span>30 minutos de evaluación</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-cambridge-gold">•</span>
                    <span>Niveles A1 a C2</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-cambridge-gold">•</span>
                    <span>Certificado de participación</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-cambridge-gold">•</span>
                    <span>Recomendación personalizada</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-2xl font-cambridge font-bold text-cambridge-blue mb-6">
                Agendá tu Test Gratuito
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    placeholder="+54 9 XXX XXXX"
                  />
                </div>

                <div>
                  <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 mb-2">
                    Horario Preferido
                  </label>
                  <select
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Seleccioná un horario</option>
                    <option value="morning">Mañana (9:00 - 12:00)</option>
                    <option value="afternoon">Tarde (14:00 - 18:00)</option>
                    <option value="evening">Noche (19:00 - 21:00)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
                >
                  {isSubmitting ? 'Agendando...' : 'Agendar Test Gratuito'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  📅 Te contactaremos dentro de 24 horas hábiles
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Sin compromiso de inscripción
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LevelTest;
