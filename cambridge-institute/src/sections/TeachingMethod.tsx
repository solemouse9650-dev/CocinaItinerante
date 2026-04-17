import React from 'react';

const TeachingMethod: React.FC = () => {
  const features = [
    {
      icon: "💬",
      title: "Enfoque Conversacional",
      description: "Aprendizaje basado en la comunicación real desde el primer día. Practicás hablando en situaciones cotidianas y profesionales.",
      benefits: ["Mayor fluidez natural", "Confianza al hablar", "Vocabulario contextualizado"]
    },
    {
      icon: "👨‍🏫",
      title: "Profesores Certificados",
      description: "Docentes nativos y bilingües con certificaciones internacionales y amplia experiencia en enseñanza.",
      benefits: ["Pronunciación auténtica", "Conocimiento cultural", "Métodos probados"]
    },
    {
      icon: "🎯",
      title: "Clases Dinámicas",
      description: "Sesiones interactivas con tecnología moderna, role-playing, debates y proyectos prácticos.",
      benefits: ["Aprendizaje activo", "Mayor retención", "Aplicación inmediata"]
    },
    {
      icon: "📊",
      title: "Seguimiento Personalizado",
      description: "Evaluación continua y feedback individual para asegurar tu progreso constante.",
      benefits: ["Progreso medible", "Atención personalizada", "Metas adaptativas"]
    }
  ];

  const methodology = [
    {
      step: 1,
      title: "Inmersión Total",
      description: "Clases 100% en inglés desde el nivel principiante para acelerar el aprendizaje natural."
    },
    {
      step: 2,
      title: "Práctica Constante",
      description: "Ejercicios diarios y actividades reales que refuerzan lo aprendido en cada sesión."
    },
    {
      step: 3,
      title: "Contexto Real",
      description: "Situaciones auténticas de trabajo, estudio y vida cotidiana para aprendizaje aplicable."
    },
    {
      step: 4,
      title: "Evaluación Formativa",
      description: "Feedback continuo que identifica áreas de mejora y celebra tus logros."
    }
  ];

  return (
    <section id="method" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Nuestro Método de Enseñanza
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Una metodología probada que garantiza resultados rápidos y duraderos
          </p>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-cambridge-blue to-cambridge-light rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-4xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-cambridge font-bold text-cambridge-blue mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <ul className="text-sm text-gray-500 space-y-1">
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-cambridge-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Methodology Steps */}
        <div className="bg-gradient-to-r from-cambridge-blue to-cambridge-light rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-cambridge font-bold text-white text-center mb-12">
            Cómo Funciona Nuestro Método
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {methodology.map((item, index) => (
              <div key={index} className="text-center text-white">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/30">
                  <span className="text-2xl font-bold">{item.step}</span>
                </div>
                <h4 className="text-xl font-cambridge font-semibold mb-3">{item.title}</h4>
                <p className="text-white/90 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Integration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-cambridge font-bold text-cambridge-blue mb-6">
              Tecnología y Recursos Modernos
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-cambridge-blue/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">💻</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Plataforma Interactiva</h4>
                  <p className="text-gray-600">Acceso a material multimedia, ejercicios interactivos y seguimiento en tiempo real.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-cambridge-blue/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">📱</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">App Móvil</h4>
                  <p className="text-gray-600">Practicá en cualquier lugar con nuestra aplicación de ejercicios y vocabulario.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-cambridge-blue/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">🎥</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Clases Virtuales</h4>
                  <p className="text-gray-600">Aulas virtuales con pizarra interactiva, grabación y herramientas colaborativas.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-cambridge-blue/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">📚</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Biblioteca Digital</h4>
                  <p className="text-gray-600">Acceso a libros, artículos, videos y recursos actualizados constantemente.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h4 className="text-xl font-cambridge font-bold text-cambridge-blue mb-4">
                Resultados Comprobados
              </h4>
              <p className="text-gray-600 mb-6">
                Nuestro método ha sido validado por miles de estudiantes que han alcanzado sus metas
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Mejora en fluidez</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div className="bg-cambridge-blue h-2 rounded-full" style={{width: '95%'}}></div>
                  </div>
                  <span className="text-sm font-semibold text-cambridge-blue">95%</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Confianza al hablar</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div className="bg-cambridge-blue h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                  <span className="text-sm font-semibold text-cambridge-blue">92%</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Aprobación exámenes</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div className="bg-cambridge-blue h-2 rounded-full" style={{width: '98%'}}></div>
                  </div>
                  <span className="text-sm font-semibold text-cambridge-blue">98%</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Satisfacción estudiantes</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div className="bg-cambridge-blue h-2 rounded-full" style={{width: '97%'}}></div>
                  </div>
                  <span className="text-sm font-semibold text-cambridge-blue">97%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeachingMethod;
