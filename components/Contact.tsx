import React, { useState } from 'react';
import { WHATSAPP_NUMBER } from '../constants';
import { MessageCircle, Mail, MapPin, Clock, User, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleWhatsAppClick = (e: React.FormEvent) => {
    e.preventDefault();
    const baseText = message.trim() ? message : 'Gostaria de solicitar um orçamento para um projeto digital.';
    const finalMessage = name.trim() 
      ? `Olá, meu nome é *${name}*. ${baseText}`
      : `Olá! ${baseText}`;
    
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-indigo-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Main CTA Area / Form */}
          <div className="md:w-3/5 p-8 md:p-16 flex flex-col justify-center text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Pronto para o Seu Projeto Digital?
            </h2>
            <p className="text-indigo-200 text-lg mb-8 max-w-lg">
              Preencha os dados abaixo para iniciar uma conversa personalizada no WhatsApp ou clique diretamente no botão.
            </p>

            <form onSubmit={handleWhatsAppClick} className="space-y-4 max-w-md w-full">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-indigo-300" />
                </div>
                <input
                  type="text"
                  placeholder="Seu Nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-4 border-none rounded-lg bg-indigo-800 text-white placeholder-indigo-300 focus:ring-2 focus:ring-green-400 focus:bg-indigo-700 transition-colors"
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 pt-4 pointer-events-none">
                  <MessageSquare className="h-5 w-5 text-indigo-300" />
                </div>
                <textarea
                  placeholder="Como podemos ajudar? (Opcional)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="block w-full pl-10 pr-3 py-4 border-none rounded-lg bg-indigo-800 text-white placeholder-indigo-300 focus:ring-2 focus:ring-green-400 focus:bg-indigo-700 transition-colors resize-none"
                />
              </div>

              <button 
                type="submit"
                className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-1 w-full"
              >
                <MessageCircle className="w-6 h-6" />
                Iniciar Conversa WhatsApp
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="md:w-2/5 bg-indigo-800 p-8 md:p-16 text-white flex flex-col justify-center space-y-8 border-l border-indigo-700">
            <div className="flex items-start gap-4">
              <div className="bg-indigo-700 p-3 rounded-lg shadow-inner">
                <MessageCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg">WhatsApp</h4>
                <p className="text-indigo-200 text-sm md:text-base">{WHATSAPP_NUMBER}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-indigo-700 p-3 rounded-lg shadow-inner">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Email</h4>
                <p className="text-indigo-200 text-sm md:text-base">xdprojecto100mil@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-indigo-700 p-3 rounded-lg shadow-inner">
                <MapPin className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Localização</h4>
                <p className="text-indigo-200 text-sm md:text-base">Bié, Angola</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-indigo-700 p-3 rounded-lg shadow-inner">
                <Clock className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Atendimento</h4>
                <p className="text-indigo-200 text-sm md:text-base">Seg - Sex: 8h - 18h</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;