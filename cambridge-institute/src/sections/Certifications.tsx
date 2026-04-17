import React from 'react';

interface Certification {
  id: number;
  name: string;
  level: string;
  description: string;
  benefits: string[];
  duration: string;
  price: string;
  color: string;
  icon: string;
}

const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      id: 1,
      name: "B2 First",
      level: "Upper-Intermediate",
      description: "Certificación que demuestra capacidad para comunicarse eficazmente en inglés en situaciones cotidianas y profesionales.",
      benefits: [
        "Acceso a universidades en todo el mundo",
        "Mejores oportunidades laborales",
        "Validez internacional por tiempo ilimitado",
        "Reconocimiento por empresas multinacionales"
      ],
      duration: "3 meses",
      price: "$249/mes",
      color: "blue",
      icon: "📜"
    },
    {
      id: 2,
      name: "C1 Advanced",
      level: "Advanced",
      description: "Nivel avanzado que certifica dominio del inglés para contextos académicos y profesionales exigentes.",
      benefits: [
        "Requisito para programas de maestría",
        "Acceso a puestos de alta dirección",
        "Inmigración calificada en varios países",
        "Docencia de inglés como segunda lengua"
      ],
      duration: "4 meses",
      price: "$299/mes",
      color: "green",
      icon: "🏆"
    },
    {
      id: 3,
      name: "C2 Proficiency",
      level: "Mastery",
      description: "El nivel más alto de inglés, demostrando dominio cercano al de un hablante nativo.",
      benefits: [
        "Acceso a doctorados en universidades de élite",
        "Carreras diplomáticas y en organismos internacionales",
        "Traducción e interpretación profesional",
        "Máximo reconocimiento académico y profesional"
      ],
      duration: "6 meses",
      price: "$399/mes",
      color: "purple",
      icon: "👑"
    },
    {
      id: 4,
      name: "IELTS Academic",
      level: "Academic",
      description: "Examen estandarizado para estudio y migración, reconocido por más de 11,000 organizaciones en todo el mundo.",
      benefits: [
        "Requisito principal para universidades en UK, Australia, Canadá",
        "Procesos de inmigración calificada",
        "Registro profesional en campos médicos",
        "Admisión a programas de posgrado"
      ],
      duration: "3 meses",
      price: "$279/mes",
      color: "red",
      icon: "🌍"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; border: string } } = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
      green: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
      red: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' }
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="certifications" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Certificaciones Internacionales
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Obtén títulos reconocidos globalmente que abrirán las puertas a tu futuro profesional
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {certifications.map(cert => {
            const colors = getColorClasses(cert.color);
            return (
              <div key={cert.id} className="card relative overflow-hidden group">
                <div className={`absolute top-0 right-0 w-32 h-32 ${colors.bg} rounded-full -mr-16 -mt-16 opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <span className="text-4xl">{cert.icon}</span>
                      <div>
                        <h3 className="text-2xl font-cambridge font-bold text-cambridge-blue">
                          {cert.name}
                        </h3>
                        <span className={`inline-block ${colors.bg} ${colors.text} text-sm font-medium px-3 py-1 rounded-full mt-1`}>
                          {cert.level}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{cert.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Beneficios:</h4>
                    <ul className="space-y-2">
                      {cert.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start">
                          <svg className="w-5 h-5 text-cambridge-gold mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                    <div>
                      <p className="text-sm text-gray-500">Duración</p>
                      <p className="font-semibold text-gray-800">{cert.duration}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Precio</p>
                      <p className="font-bold text-xl text-cambridge-blue">{cert.price}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button className="btn-primary flex-1">
                      Inscribirme
                    </button>
                    <button className="btn-secondary flex-1">
                      Ver temario
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Success Stories */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-cambridge font-bold text-center text-cambridge-blue mb-8">
            Historias de Éxito
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎓</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">María G.</h4>
              <p className="text-sm text-gray-600 mb-2">B2 First → Universidad de Cambridge</p>
              <p className="text-xs text-gray-500">"Gracias a mi certificación, estoy estudiando mi maestría en el Reino Unido"</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💼</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Carlos R.</h4>
              <p className="text-sm text-gray-600 mb-2">C1 Advanced → Google</p>
              <p className="text-xs text-gray-500">"Mi certificación C1 fue clave para conseguir mi trabajo en una multinacional"</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌍</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Ana L.</h4>
              <p className="text-sm text-gray-600 mb-2">IELTS → Canadá</p>
              <p className="text-xs text-gray-500">"Mi puntaje IELTS me permitió inmigrar y trabajar en Toronto"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
