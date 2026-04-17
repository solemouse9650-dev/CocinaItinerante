import React, { useState } from 'react';

interface Testimonial {
  id: number;
  name: string;
  course: string;
  testimonial: string;
  rating: number;
  image: string;
  achievement: string;
}

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "María González",
      course: "C1 Advanced",
      testimonial: "Gracias a Cambridge Institute, logré aprobar mi C1 Advanced y ahora estoy trabajando en una multinacional en Londres. El método de enseñanza es increíblemente efectivo.",
      rating: 5,
      image: "👩‍💼",
      achievement: "Trabajando en Londres"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      course: "B2 First",
      testimonial: "Empecé desde cero y en 8 meses ya tenía mi certificación B2. Los profesores son excelentes y el seguimiento personalizado marcó la diferencia.",
      rating: 5,
      image: "👨‍🎓",
      achievement: "Universidad de Toronto"
    },
    {
      id: 3,
      name: "Ana Martínez",
      course: "IELTS Academic",
      testimonial: "Necesitaba 7.0 en IELTS para mi maestría y gracias a la preparación intensiva obtuve 8.0. ¡Altamente recomendado!",
      rating: 5,
      image: "👩‍🔬",
      achievement: "Maestría en Australia"
    },
    {
      id: 4,
      name: "Diego Silva",
      course: "Inglés Empresarial",
      testimonial: "El curso de inglés empresarial transformó mi carrera. Ahora puedo negociar en inglés con clientes de todo el mundo.",
      rating: 5,
      image: "👨‍💻",
      achievement: "CEO Tech Startup"
    },
    {
      id: 5,
      name: "Lucía Fernández",
      course: "C2 Proficiency",
      testimonial: "El nivel C2 abrió puertas que nunca imaginé. Ahora trabajo como traductora para la ONU. ¡El mejor investimento de mi vida!",
      rating: 5,
      image: "👩‍⚖️",
      achievement: "Traductora ONU"
    },
    {
      id: 6,
      name: "Roberto Torres",
      course: "Preparación Cambridge",
      testimonial: "Con su ayuda aprobé todos los exámenes Cambridge. Ahora estoy haciendo mi doctorado en Harvard.",
      rating: 5,
      image: "👨‍🏫",
      achievement: "Doctorado Harvard"
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
            Lo que Dicen Nuestros Estudiantes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Historias reales de éxito que inspiran
          </p>
        </div>

        {/* Main Testimonial Slider */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative">
            <div className="card p-8 md:p-12">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-cambridge-blue/10 rounded-full flex items-center justify-center text-3xl">
                    {testimonials[activeIndex].image}
                  </div>
                  <div>
                    <h3 className="text-xl font-cambridge font-bold text-cambridge-blue">
                      {testimonials[activeIndex].name}
                    </h3>
                    <p className="text-gray-600">{testimonials[activeIndex].course}</p>
                    <p className="text-sm text-cambridge-gold font-medium">
                      {testimonials[activeIndex].achievement}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-cambridge-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              
              <blockquote className="text-lg text-gray-700 italic mb-8 leading-relaxed">
                "{testimonials[activeIndex].testimonial}"
              </blockquote>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full bg-cambridge-blue/10 hover:bg-cambridge-blue/20 transition-colors"
                >
                  <svg className="w-6 h-6 text-cambridge-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === activeIndex ? 'bg-cambridge-blue' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full bg-cambridge-blue/10 hover:bg-cambridge-blue/20 transition-colors"
                >
                  <svg className="w-6 h-6 text-cambridge-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((testimonial) => (
            <div key={testimonial.id} className="card group hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-cambridge-blue/10 rounded-full flex items-center justify-center text-xl">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.course}</p>
                </div>
              </div>
              
              <div className="flex space-x-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-cambridge-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                "{testimonial.testimonial}"
              </p>
              
              <p className="text-cambridge-gold text-sm font-medium">
                {testimonial.achievement}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-cambridge-blue to-cambridge-light rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-cambridge-gold mb-2">4.9/5</div>
              <div className="text-white/90">Calificación promedio</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cambridge-gold mb-2">500+</div>
              <div className="text-white/90">Testimonios</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cambridge-gold mb-2">98%</div>
              <div className="text-white/90">Recomiendan</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cambridge-gold mb-2">15</div>
              <div className="text-white/90">Años de experiencia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
