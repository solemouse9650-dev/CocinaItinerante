import React from 'react';

const AboutUs: React.FC = () => {
  const timeline = [
    {
      year: "2009",
      title: "Nacimiento",
      description: "Fundamos Cambridge Institute con la misión de ofrecer educación de inglés de excelencia."
    },
    {
      year: "2012",
      title: "Primera Certificación",
      description: "Logramos nuestro primer 100% de aprobación en exámenes Cambridge."
    },
    {
      year: "2015",
      title: "Expansión Digital",
      description: "Lanzamos nuestra plataforma online, llegando a estudiantes de todo el mundo."
    },
    {
      year: "2018",
      title: "Reconocimiento Internacional",
      description: "Fuimos reconocidos como centro oficial de preparación Cambridge."
    },
    {
      year: "2021",
      title: "Innovación Tecnológica",
      description: "Implementamos IA y tecnología avanzada en nuestro método de enseñanza."
    },
    {
      year: "2024",
      title: "Liderazgo Regional",
      description: "Nos convertimos en el instituto líder con más de 5,000 graduados exitosos."
    }
  ];

  const values = [
    {
      icon: "🎯",
      title: "Excelencia",
      description: "Comprometidos con los más altos estándares educativos y resultados excepcionales."
    },
    {
      icon: "🌍",
      title: "Visión Global",
      description: "Preparamos estudiantes para triunfar en un mundo interconectado y multicultural."
    },
    {
      icon: "🤝",
      title: "Integridad",
      description: "Actuamos con honestidad, transparencia y responsabilidad en todo lo que hacemos."
    },
    {
      icon: "🚀",
      title: "Innovación",
      description: "Incorporamos continuamente nuevas tecnologías y metodologías educativas."
    }
  ];

  const team = [
    {
      name: "Dr. Michael Thompson",
      role: "Director Académico",
      description: "PhD en Lingüística de Cambridge University con 20 años de experiencia.",
      image: "👨‍🏫"
    },
    {
      name: "Sarah Johnson",
      role: "Directora de Operaciones",
      description: "Experta en gestión educativa internacional, ex-directora en British Council.",
      image: "👩‍💼"
    },
    {
      name: "Prof. James Wilson",
      role: "Coordinador de Exámenes",
      description: "Examinador oficial Cambridge con especialización en evaluación lingüística.",
      image: "👨‍📚"
    },
    {
      name: "Emily Chen",
      role: "Directora de Tecnología",
      description: "Pionera en EdTech, desarrolló plataformas educativas utilizadas globalmente.",
      image: "👩‍💻"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Sobre Cambridge Institute
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            15 años formando líderes globales con el estándar más alto en educación del inglés
          </p>
        </div>

        {/* Mission and Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-cambridge-blue/10 rounded-full flex items-center justify-center mr-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-cambridge font-bold text-cambridge-blue">Misión</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Transformar vidas a través de la educación del inglés de excelencia, empoderando a nuestros estudiantes 
              para alcanzar sus metas académicas y profesionales en un mundo globalizado. Nos comprometemos a proporcionar 
              una experiencia educativa excepcional que combine metodologías probadas con innovación constante.
            </p>
          </div>

          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-cambridge-blue/10 rounded-full flex items-center justify-center mr-4">
                <span className="text-2xl">🔭</span>
              </div>
              <h3 className="text-2xl font-cambridge font-bold text-cambridge-blue">Visión</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Ser el instituto líder en educación del inglés a nivel mundial, reconocido por nuestra excelencia académica, 
              innovación tecnológica y el éxito de nuestros graduados. Aspiramos a ser el puente que conecta a nuestros 
              estudiantes con oportunidades globales, rompiendo barreras lingüísticas y culturales.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-cambridge font-bold text-center text-cambridge-blue mb-12">
            Nuestra Historia
          </h3>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-cambridge-blue/20"></div>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1"></div>
                  <div className="w-12 h-12 bg-cambridge-blue rounded-full flex items-center justify-center text-white font-bold z-10">
                    {item.year.slice(-2)}
                  </div>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <div className="bg-white rounded-lg shadow-lg p-6 inline-block">
                      <h4 className="font-bold text-cambridge-blue mb-1">{item.year}</h4>
                      <h5 className="font-semibold text-gray-800 mb-2">{item.title}</h5>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h3 className="text-2xl font-cambridge font-bold text-center text-cambridge-blue mb-12">
            Nuestros Valores
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-cambridge-blue to-cambridge-light rounded-full flex items-center justify-center mx-auto mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{value.icon}</span>
                </div>
                <h4 className="text-lg font-cambridge font-bold text-cambridge-blue mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h3 className="text-2xl font-cambridge font-bold text-center text-cambridge-blue mb-12">
            Nuestro Equipo Líder
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center group hover:shadow-2xl transition-all duration-300">
                <div className="w-24 h-24 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">
                  {member.image}
                </div>
                <h4 className="font-semibold text-gray-800 mb-1">{member.name}</h4>
                <p className="text-cambridge-blue font-medium text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-cambridge-blue to-cambridge-light rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-cambridge font-bold mb-4">
            Únete a Nuestra Comunidad Global
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Formá parte de más de 5,000 graduados que están transformando el mundo con su dominio del inglés
          </p>
          <button className="bg-white text-cambridge-blue hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            Comenzar mi Viaje
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
