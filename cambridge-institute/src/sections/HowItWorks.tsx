import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: "Evaluación de Nivel",
      description: "Hacé nuestro test gratuito online o presencial para determinar tu nivel actual de inglés.",
      details: [
        "Test de 30 minutos",
        "Evaluación oral y escrita",
        "Resultado inmediato",
        "Recomendación personalizada"
      ],
      icon: "📝"
    },
    {
      number: 2,
      title: "Elegí tu Curso",
      description: "Basado en tu evaluación, seleccioná el curso que mejor se adapte a tus objetivos y disponibilidad.",
      details: [
        "Asesoramiento personalizado",
        "Flexibilidad de horarios",
        "Modalidad online o presencial",
        "Planes de financiación"
      ],
      icon: "🎯"
    },
    {
      number: 3,
      title: "Empezá tus Clases",
      description: "Unite a nuestras clases dinámicas y comenzá a ver resultados desde la primera semana.",
      details: [
        "Clases grupales reducidas",
        "Material incluido",
        "Acceso a plataforma digital",
        "Soporte permanente"
      ],
      icon: "🚀"
    },
    {
      number: 4,
      title: "Certificá tu Nivel",
      description: "Preparate y presentate a exámenes internacionales para obtener tu certificación.",
      details: [
        "Preparación intensiva",
        "Simulacros de examen",
        "Garantía de aprobación",
        "Título con validez internacional"
      ],
      icon: "🏆"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Cómo Funciona
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tu camino hacia el dominio del inglés en 4 simples pasos
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Desktop Timeline */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-cambridge-blue/20"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {steps.map((step, index) => (
              <div key={step.number} className={`relative ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:ml-auto'}`}>
                {/* Timeline Dot */}
                <div className="hidden lg:block absolute top-8 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-cambridge-blue rounded-full border-4 border-white shadow-lg z-10"></div>
                
                <div className="card group hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-cambridge-blue to-cambridge-light rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl">{step.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-3">
                        <span className="text-3xl font-bold text-cambridge-gold mr-3">{step.number}</span>
                        <h3 className="text-xl font-cambridge font-bold text-cambridge-blue">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 mb-4">{step.description}</p>
                      <ul className="space-y-2">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-500">
                            <svg className="w-4 h-4 text-cambridge-gold mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-cambridge-blue to-cambridge-light rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-cambridge font-bold mb-4">
            ¿Listo para Empezar?
          </h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Tomá el primer paso hoy mismo. Hacé nuestro test de nivel gratuito y descubrí el curso perfecto para vos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-cambridge-blue hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              Hacer Test de Nivel Gratis
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-cambridge-blue font-semibold py-3 px-8 rounded-lg transition-all duration-300">
              Agendar Consulta Gratuita
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-cambridge font-bold text-center text-cambridge-blue mb-8">
            Preguntas Frecuentes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="font-semibold text-gray-800 mb-3">¿Cuánto tiempo toma ver resultados?</h4>
              <p className="text-gray-600 text-sm">La mayoría de nuestros estudiantes notan mejoras significativas en 4-6 semanas con práctica constante.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="font-semibold text-gray-800 mb-3">¿Qué pasa si no sé mi nivel actual?</h4>
              <p className="text-gray-600 text-sm">Ofrecemos una evaluación gratuita y sin compromiso para determinar tu nivel exacto.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="font-semibold text-gray-800 mb-3">¿Las certificaciones tienen validez internacional?</h4>
              <p className="text-gray-600 text-sm">Sí, todas nuestras certificaciones Cambridge e IELTS son reconocidas globalmente.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="font-semibold text-gray-800 mb-3">¿Ofrecen planes de financiación?</h4>
              <p className="text-gray-600 text-sm">Sí, contamos con planes de pago flexibles adaptados a tus necesidades.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
