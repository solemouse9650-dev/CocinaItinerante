import React, { useState } from 'react';

interface Course {
  id: number;
  title: string;
  description: string;
  levels: string[];
  modalities: string[];
  duration: string;
  price: string;
  image: string;
  popular?: boolean;
}

const Courses: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const courses: Course[] = [
    {
      id: 1,
      title: "Inglés para Niños",
      description: "Aprendizaje divertido y efectivo para los más pequeños con metodología adaptada a su edad.",
      levels: ["A1", "A2"],
      modalities: ["Online", "Presencial"],
      duration: "3 meses",
      price: "$99/mes",
      image: "👶",
      popular: true
    },
    {
      id: 2,
      title: "Inglés para Adolescentes",
      description: "Prepara a los jóvenes para el futuro académico y profesional con inglés moderno.",
      levels: ["A1", "A2", "B1"],
      modalities: ["Online", "Presencial"],
      duration: "4 meses",
      price: "$129/mes",
      image: "👦"
    },
    {
      id: 3,
      title: "Inglés para Adultos",
      description: "Desarrolla habilidades comunicativas reales para el trabajo y la vida cotidiana.",
      levels: ["A1", "A2", "B1", "B2"],
      modalities: ["Online", "Presencial"],
      duration: "6 meses",
      price: "$149/mes",
      image: "👨‍💼",
      popular: true
    },
    {
      id: 4,
      title: "Inglés Empresarial",
      description: "Especializado para profesionales y empresas con vocabulario técnico y de negocios.",
      levels: ["B1", "B2", "C1"],
      modalities: ["Online", "In-company"],
      duration: "8 meses",
      price: "$299/mes",
      image: "🏢"
    },
    {
      id: 5,
      title: "Preparación Cambridge",
      description: "Preparación intensiva para exámenes oficiales Cambridge con garantía de aprobación.",
      levels: ["B1", "B2", "C1", "C2"],
      modalities: ["Online", "Presencial"],
      duration: "3 meses",
      price: "$249/mes",
      image: "🎓"
    },
    {
      id: 6,
      title: "Preparación IELTS",
      description: "Entrenamiento específico para el examen IELTS con simulacros y feedback personalizado.",
      levels: ["B2", "C1", "C2"],
      modalities: ["Online", "Presencial"],
      duration: "3 meses",
      price: "$279/mes",
      image: "📝"
    }
  ];

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const filteredCourses = selectedLevel === 'all' 
    ? courses 
    : courses.filter(course => course.levels.includes(selectedLevel));

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Cursos Adaptados a tus Necesidades
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desde principiantes hasta avanzados, tenemos el curso perfecto para vos
          </p>
        </div>

        {/* Level Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {levels.map(level => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedLevel === level
                  ? 'bg-cambridge-blue text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {level === 'all' ? 'Todos los niveles' : `Nivel ${level}`}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div key={course.id} className="card relative group">
              {course.popular && (
                <div className="absolute -top-3 -right-3 z-10">
                  <span className="bg-cambridge-gold text-white text-xs font-bold px-3 py-1 rounded-full">
                    POPULAR
                  </span>
                </div>
              )}
              
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">{course.image}</div>
                <h3 className="text-xl font-cambridge font-bold text-cambridge-blue mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Niveles:</span>
                  <div className="flex gap-1">
                    {course.levels.map(level => (
                      <span key={level} className="bg-cambridge-blue/10 text-cambridge-blue px-2 py-1 rounded text-xs font-medium">
                        {level}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Modalidad:</span>
                  <span className="text-gray-700">{course.modalities.join(" / ")}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Duración:</span>
                  <span className="text-gray-700">{course.duration}</span>
                </div>
              </div>

              <div className="text-center mb-6">
                <div className="text-2xl font-bold text-cambridge-blue mb-4">{course.price}</div>
              </div>

              <div className="space-y-3">
                <button className="btn-primary w-full">
                  Inscribirme
                </button>
                <button className="btn-secondary w-full">
                  Más información
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-cambridge-blue to-cambridge-light rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-cambridge font-bold mb-4">
            ¿No sabés qué nivel elegir?
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Hacé nuestro test de nivel gratuito y te recomendaremos el curso perfecto para vos
          </p>
          <button className="bg-white text-cambridge-blue hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            Hacer Test de Nivel Gratis
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
