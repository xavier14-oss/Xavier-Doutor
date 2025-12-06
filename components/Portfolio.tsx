import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { X, ZoomIn } from 'lucide-react';
import { PortfolioItem } from '../types';

const Portfolio: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedItem(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nosso Portfólio</h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400">Alguns dos nossos projetos recentes. Clique para ampliar.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <div 
              key={item.id} 
              className="group cursor-pointer flex flex-col"
              onClick={() => openModal(item)}
            >
              <div className="relative overflow-hidden rounded-xl aspect-square bg-gray-800 mb-4 shadow-lg border border-gray-800">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                   <div className="bg-white/10 p-4 rounded-full backdrop-blur-md border border-white/20 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-8 h-8 text-white" />
                   </div>
                </div>
              </div>
              
              <div className="text-center px-2">
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1 uppercase tracking-widest font-medium group-hover:text-gray-400 transition-colors">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
        >
          <button 
            className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors bg-white/10 p-2 rounded-full"
            onClick={closeModal}
          >
            <X size={32} />
          </button>
          
          <div 
            className="max-w-5xl w-full max-h-[90vh] overflow-y-auto bg-gray-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
             <div className="md:w-2/3 h-64 md:h-auto bg-black flex items-center justify-center p-4">
                <img 
                  src={selectedItem.imageUrl} 
                  alt={selectedItem.title} 
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
             </div>
             
             <div className="md:w-1/3 p-8 flex flex-col justify-center bg-gray-900 border-l border-gray-800">
                <span className="text-indigo-400 font-bold tracking-wider uppercase text-sm mb-2">{selectedItem.category}</span>
                <h3 className="text-3xl font-bold text-white mb-4">{selectedItem.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Este projeto foi desenvolvido com foco em performance e experiência do usuário. 
                  Utilizamos as tecnologias mais modernas para garantir um resultado profissional.
                </p>
                
                <div className="mt-auto pt-6 border-t border-gray-800">
                   <button 
                     onClick={closeModal}
                     className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-colors shadow-lg shadow-indigo-500/20"
                   >
                     Fechar
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;