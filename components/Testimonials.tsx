import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">O Que Dizem Nossos Clientes</h2>
          <p className="text-gray-600">A satisfação dos nossos clientes é o nosso maior sucesso</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-lg relative">
              <Quote className="absolute top-6 right-6 text-indigo-100 w-12 h-12" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={t.avatarUrl} 
                  alt={t.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-indigo-100"
                />
                <div>
                  <h4 className="font-bold text-lg text-gray-900">{t.name}</h4>
                  <p className="text-indigo-600 text-sm font-medium">{t.role}</p>
                </div>
              </div>
              
              <p className="text-gray-600 italic leading-relaxed">
                "{t.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;