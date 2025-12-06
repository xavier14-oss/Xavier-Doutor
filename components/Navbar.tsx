import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AI_STUDIO_URL, LOGO_URL } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: AI_STUDIO_URL },
    { name: 'Serviços', href: AI_STUDIO_URL },
    { name: 'Planos', href: AI_STUDIO_URL },
    { name: 'Portfólio', href: AI_STUDIO_URL },
    { name: 'Contactos', href: AI_STUDIO_URL },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href={AI_STUDIO_URL} className="flex items-center">
              <img 
                src={LOGO_URL} 
                alt="XD Projeto 100 Mil" 
                className="h-14 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`font-medium hover:text-indigo-600 transition-colors ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href={AI_STUDIO_URL} 
              className="bg-indigo-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30"
            >
              Fale Connosco
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-700 hover:text-indigo-600 focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col items-center space-y-4 animate-fade-in-down border-t">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium text-gray-700 hover:text-indigo-600"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={AI_STUDIO_URL}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold w-3/4 text-center"
            onClick={() => setIsOpen(false)}
          >
            Fale Connosco
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;