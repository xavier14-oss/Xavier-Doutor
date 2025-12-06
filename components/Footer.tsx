import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { LOGO_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-4 md:mb-0 text-center md:text-left">
             <img 
               src={LOGO_URL} 
               alt="XD Projeto 100 Mil" 
               className="h-12 w-auto object-contain mb-3 mx-auto md:mx-0 opacity-90"
             />
             <p className="mt-2 text-sm">Inovação ao seu alcance.</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-6 h-6" /></a>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2025 XD Projeto. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Política de Privacidade</a>
            <a href="#" className="hover:text-white">Termos de Serviço</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;