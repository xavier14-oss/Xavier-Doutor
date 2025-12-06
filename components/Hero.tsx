import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AI_STUDIO_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/180/1920/1080" 
          alt="Technology Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-600/30 border border-indigo-400 text-indigo-100 text-sm font-semibold tracking-wide backdrop-blur-sm">
            INOVAÇÃO DIGITAL
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            Transformamos Ideias em <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Projetos Digitais Profissionais
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light">
            Criação de Sites, Aplicativos e Soluções Digitais sob Medida. 
            Elevamos o padrão do seu negócio para o próximo nível.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a 
              href={AI_STUDIO_URL} 
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              Solicitar Serviço
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <a 
              href={AI_STUDIO_URL} 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg font-bold text-lg transition-all backdrop-blur-sm"
            >
              Ver Portfólio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;