import React from 'react';
import { PLANS, AI_STUDIO_URL } from '../constants';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Escolha o Melhor Plano Para Você</h2>
          <p className="text-gray-600">Investimento justo para resultados profissionais</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {PLANS.map((plan, index) => (
            <div 
              key={index} 
              className={`relative w-full rounded-2xl overflow-hidden transition-all duration-300 flex flex-col ${
                plan.isFeatured 
                  ? 'border-2 border-indigo-500 shadow-2xl scale-100 lg:scale-105 z-10' 
                  : 'border border-gray-200 shadow-xl bg-white lg:my-4'
              }`}
            >
              {plan.isFeatured && (
                <div className="bg-indigo-600 text-white text-center py-2 text-sm font-bold tracking-wider uppercase">
                  Popular
                </div>
              )}

              <div className={`p-8 ${plan.isFeatured ? 'bg-indigo-50' : 'bg-white'} flex-grow flex flex-col`}>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-6">
                  <span className={`text-4xl font-extrabold ${plan.color === 'violet' ? 'text-indigo-600' : plan.color === 'indigo' ? 'text-indigo-800' : 'text-blue-600'}`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-500 ml-2 font-medium text-sm">/ único</span>
                </div>

                <a 
                  href={AI_STUDIO_URL}
                  className={`block w-full py-4 px-6 rounded-lg text-center font-bold text-lg transition-colors mb-8 ${
                    plan.isFeatured 
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-500/50' 
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg'
                  }`}
                >
                  {plan.buttonText}
                </a>

                <ul className="space-y-4">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start">
                      <div className={`rounded-full p-1 mr-3 flex-shrink-0 ${plan.isFeatured ? 'bg-indigo-100 text-indigo-600' : 'bg-blue-100 text-blue-600'}`}>
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700 font-medium text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;