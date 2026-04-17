import React, { useState } from 'react';

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    level: '',
    course: '',
    modality: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const levels = ['Principiante', 'Intermedio', 'Avanzado', 'No estoy seguro'];
  const courses = [
    'Inglés para Niños',
    'Inglés para Adolescentes', 
    'Inglés para Adultos',
    'Inglés Empresarial',
    'Preparación Cambridge',
    'Preparación IELTS'
  ];
  const modalities = ['Online', 'Presencial', 'Ambas'];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Comenzá tu Viaje Hoy
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Inscribite ahora y transformá tu futuro con el inglés
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card shadow-2xl">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div>
                    <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
                      WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                      placeholder="+54 9 11 1234-5678"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    placeholder="email@ejemplo.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-2">
                      Nivel actual
                    </label>
                    <select
                      id="level"
                      name="level"
                      value={formData.level}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Seleccionar...</option>
                      {levels.map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-2">
                      Curso de interés
                    </label>
                    <select
                      id="course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Seleccionar...</option>
                      {courses.map(course => (
                        <option key={course} value={course}>{course}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modality" className="block text-sm font-medium text-gray-700 mb-2">
                      Modalidad preferida
                    </label>
                    <select
                      id="modality"
                      name="modality"
                      value={formData.modality}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Seleccionar...</option>
                      {modalities.map(modality => (
                        <option key={modality} value={modality}>{modality}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje (opcional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambridge-blue focus:border-transparent transition-all duration-300"
                    placeholder="Contanos más sobre tus objetivos..."
                  />
                </div>

                <div className="bg-cambridge-blue/5 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>🎁 Beneficio especial:</strong> Inscribite hoy y obtené 15% de descuento en tu primer mes de clases.
                  </p>
                  <p className="text-xs text-gray-500">
                    *Válido para inscripciones realizadas antes del fin de mes. Aplican términos y condiciones.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary text-lg py-4"
                >
                  Inscribirme Ahora
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Al inscribirte, aceptas nuestros términos y condiciones y política de privacidad.
                </p>
              </form>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-cambridge font-bold text-cambridge-blue mb-4">
                  ¡Inscripción Recibida!
                </h3>
                <p className="text-gray-600 mb-6">
                  Gracias por inscribirte. Uno de nuestros asesores te contactará dentro de las próximas 24 horas.
                </p>
                <div className="bg-cambridge-blue/10 rounded-lg p-4">
                  <p className="text-sm text-gray-700">
                    <strong>Próximo paso:</strong> Recibirás un email con tu test de nivel gratuito y detalles sobre tu primera clase.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Alternative Contact Methods */}
          <div className="mt-12 text-center">
            <h3 className="text-xl font-cambridge font-bold text-cambridge-blue mb-6">
              ¿Prefieres contactarnos directamente?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💬</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">WhatsApp</h4>
                <p className="text-sm text-gray-600 mb-3">Chateá con un asesor</p>
                <button className="text-green-600 hover:text-green-700 font-medium text-sm">
                  Chatear ahora
                </button>
              </div>

              <div className="card text-center">
                <div className="w-16 h-16 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📞</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Teléfono</h4>
                <p className="text-sm text-gray-600 mb-3">Lunes a viernes 9-18hs</p>
                <p className="text-cambridge-blue font-medium text-sm">+54 11 1234-5678</p>
              </div>

              <div className="card text-center">
                <div className="w-16 h-16 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📧</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
                <p className="text-sm text-gray-600 mb-3">Respuesta en 24hs</p>
                <p className="text-cambridge-blue font-medium text-sm">info@cambridge.edu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
