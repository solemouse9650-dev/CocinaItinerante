import React from 'react';

const Trust: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Por qué confiar en Cambridge Institute
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Más de una década formando profesionales con el estándar más alto del mercado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="card text-center">
            <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">👥</span>
            </div>
            <div className="text-4xl font-bold text-cambridge-blue mb-2">+5,000</div>
            <div className="text-gray-600 font-medium">Alumnos graduados</div>
          </div>

          <div className="card text-center">
            <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📅</span>
            </div>
            <div className="text-4xl font-bold text-cambridge-blue mb-2">15</div>
            <div className="text-gray-600 font-medium">Años de experiencia</div>
          </div>

          <div className="card text-center">
            <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🏆</span>
            </div>
            <div className="text-4xl font-bold text-cambridge-blue mb-2">98%</div>
            <div className="text-gray-600 font-medium">Aprobación certificaciones</div>
          </div>

          <div className="card text-center">
            <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🌍</span>
            </div>
            <div className="text-4xl font-bold text-cambridge-blue mb-2">50+</div>
            <div className="text-gray-600 font-medium">Países con validez</div>
          </div>
        </div>

        {/* Certifications Badges */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-cambridge font-bold text-center text-cambridge-blue mb-8">
            Certificaciones Internacionales Reconocidas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-cambridge-blue">B2</span>
              </div>
              <p className="text-sm font-medium text-gray-700">First Certificate</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-green-700">C1</span>
              </div>
              <p className="text-sm font-medium text-gray-700">Advanced</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-purple-700">C2</span>
              </div>
              <p className="text-sm font-medium text-gray-700">Proficiency</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-red-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-red-700">IELTS</span>
              </div>
              <p className="text-sm font-medium text-gray-700">Academic</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;
