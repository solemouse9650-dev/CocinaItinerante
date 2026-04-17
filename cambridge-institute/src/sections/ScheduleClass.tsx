import React, { useState } from 'react';

const ScheduleClass: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    currentLevel: '',
    preferredSchedule: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl shadow-2xl p-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-cambridge font-bold text-cambridge-blue mb-4">
                ¡Clase Agendada!
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Nos comunicaremos contigo a la brevedad para confirmar tu clase gratuita.
              </p>
              <div className="bg-cambridge-blue/10 rounded-lg p-6">
                <p className="text-cambridge-blue font-medium">
                  📅 Te contactaremos dentro de 24 horas hábiles
                </p>
                <p className="text-cambridge-blue font-medium mt-2">
                  📧 Revisa tu email: {formData.email}
                </p>
                <p className="text-cambridge-blue font-medium mt-2">
                  📱 WhatsApp: {formData.phone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-r from-cambridge-light to-cambridge-blue">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white">
              <h2 className="text-4xl font-cambridge font-bold mb-6 animate-fade-in">
                Agendá tu <span className="text-cambridge-gold">Clase Gratuita</span>
              </h2>
              <p className="text-xl mb-8 animate-slide-up">
                Viví la experiencia Cambridge Institute sin compromiso. Conocé nuestro método innovador.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <h3 className="font-bold text-lg mb-4 text-cambridge-gold">¿Qué incluye la clase gratuita?</h3>
                  <ul className="space-y-3 text-white/95">
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-cambridge-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-cambridge-blue text-sm font-bold">✓</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Clase Demo de 45 minutos</h4>
                        <p className="text-white/80 text-sm">Experiencia completa de nuestro método</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-cambridge-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-cambridge-blue text-sm font-bold">✓</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Evaluación de Nivel</h4>
                        <p className="text-white/80 text-sm">Descubrí tu nivel actual de inglés</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-cambridge-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-cambridge-blue text-sm font-bold">✓</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Plan de Estudio Personalizado</h4>
                        <p className="text-white/80 text-sm">Recomendación sin compromiso</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-cambridge-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-cambridge-blue text-sm font-bold">✓</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Material Didáctico</h4>
                        <p className="text-white/80 text-sm">Acceso a recursos digitales</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cambridge-gold">500+</div>
                    <p className="text-white/80 text-sm">Alumnos Satisfechos</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cambridge-gold">98%</div>
                    <p className="text-white/80 text-sm">Recomiendan</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cambridge-gold">4.9</div>
                    <p className="text-white/80 text-sm">Calificación</p>
                  </div>
                </div>
              </div>

              <div className="bg-cambridge-gold/20 backdrop-blur-sm rounded-lg p-6 border border-cambridge-gold/30">
                <h3 className="font-bold text-lg mb-3 text-cambridge-gold">🎓 Beneficios Exclusivos</h3>
                <ul className="space-y-2 text-white/95">
                  <li>• Acceso a plataforma digital</li>
                  <li>• Material de estudio original</li>
                  <li>• Certificado de participación</li>
                  <li>• Descuento en primera cuota</li>
                </ul>
              </div>
            </div>

            {/* Right Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-2xl font-cambridge font-bold text-cambridge-blue mb-6">
                Reservá tu Clase Gratuita
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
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
                </div>

                <div className="grid md:grid-cols-2 gap-6">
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
                    <label htmlFor="currentLevel" className="block text-sm font-medium text-gray-700 mb-2">
                      Nivel Actual (si lo conocés)
                    </label>
                    <select
                      id="currentLevel"
                      name="currentLevel"
                      value={formData.currentLevel}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    >
                      <option value="">No estoy seguro</option>
                      <option value="A1">A1 - Principiante</option>
                      <option value="A2">A2 - Básico</option>
                      <option value="B1">B1 - Intermedio</option>
                      <option value="B2">B2 - Intermedio Alto</option>
                      <option value="C1">C1 - Avanzado</option>
                      <option value="C2">C2 - Nativo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="preferredSchedule" className="block text-sm font-medium text-gray-700 mb-2">
                    Horario Preferido
                  </label>
                  <select
                    id="preferredSchedule"
                    name="preferredSchedule"
                    value={formData.preferredSchedule}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Seleccioná un horario</option>
                    <option value="morning">Mañana (9:00 - 12:00)</option>
                    <option value="afternoon">Tarde (14:00 - 18:00)</option>
                    <option value="evening">Noche (19:00 - 21:00)</option>
                    <option value="weekend">Fin de Semana</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje Adicional (opcional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    placeholder="Contanos sobre tus objetivos de aprendizaje..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
                >
                  {isSubmitting ? 'Reservando...' : 'Reservar Clase Gratuita'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  📅 Te contactaremos para confirmar el horario
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  🎓 Sin compromiso de inscripción
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleClass;
