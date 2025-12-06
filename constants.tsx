import { Globe, Smartphone, Palette, Cpu } from 'lucide-react';
import { ServiceItem, PricingPlan, PortfolioItem, Testimonial } from './types';

// TODO: Substitua este link pelo link real da sua imagem de logótipo
export const LOGO_URL = "https://placehold.co/200x80/2e1065/fbbf24?text=XD+PROJETO";

export const WHATSAPP_NUMBER = "244923024264";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export const AI_STUDIO_URL = "https://aistudio.google.com";

export const SERVICES: ServiceItem[] = [
  {
    title: "Criação de Sites Profissionais",
    description: ["Sites responsivos", "SEO básico", "Velocidade otimizada", "Ideal para empresas"],
    icon: Globe,
    image: "https://picsum.photos/id/60/800/600"
  },
  {
    title: "Desenvolvimento de Aplicativos",
    description: ["Apps Android", "Apps iOS", "Apps híbridos", "Rápidos e leves"],
    icon: Smartphone,
    image: "https://picsum.photos/id/119/800/600"
  },
  {
    title: "Gestão de Marca Digital",
    description: ["Identidade visual", "Design de logotipo", "Curadoria digital", "Consultoria de marca"],
    icon: Palette,
    image: "https://picsum.photos/id/250/800/600"
  },
  {
    title: "Automação e IA",
    description: ["Chatbots inteligentes", "Sistemas automáticos", "Integrações digitais", "Eficiência garantida"],
    icon: Cpu,
    image: "https://picsum.photos/id/201/800/600"
  }
];

export const PLANS: PricingPlan[] = [
  {
    name: "Plano Básico",
    price: "25.000 Kz",
    features: [
      "Site simples (One Page)",
      "Design Responsivo (Mobile)",
      "Botão WhatsApp",
      "Hospedagem inclusa (1 ano)",
      "Entrega Rápida"
    ],
    isFeatured: false,
    color: "blue",
    buttonText: "Escolher Básico"
  },
  {
    name: "Plano Popular",
    price: "35.000 Kz",
    features: [
      "Site Institucional (até 3 págs)",
      "Formulário de Contacto",
      "SEO Básico (Google)",
      "Integração Redes Sociais",
      "Email Profissional",
      "Suporte Prioritário"
    ],
    isFeatured: true,
    color: "violet",
    buttonText: "Escolher Popular"
  },
  {
    name: "Plano Avançado",
    price: "50.000 Kz",
    features: [
      "Site Completo / Catálogo",
      "Painel Administrativo",
      "SEO Avançado",
      "Blog ou Notícias",
      "Google Maps Integrado",
      "Suporte Premium 24/7"
    ],
    isFeatured: false,
    color: "indigo",
    buttonText: "Escolher Avançado"
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1, title: "E-commerce Fashion", category: "Web Design", imageUrl: "https://picsum.photos/id/445/600/600" },
  { id: 2, title: "App Delivery", category: "Mobile App", imageUrl: "https://picsum.photos/id/292/600/600" },
  { id: 3, title: "Fintech Dashboard", category: "Web App", imageUrl: "https://picsum.photos/id/3/600/600" },
  { id: 4, title: "Restaurante Gourmet", category: "Branding", imageUrl: "https://picsum.photos/id/225/600/600" },
  { id: 5, title: "Escola Online", category: "Plataforma", imageUrl: "https://picsum.photos/id/366/600/600" },
  { id: 6, title: "Clínica Médica", category: "Web Design", imageUrl: "https://picsum.photos/id/180/600/600" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Carlos Mendes",
    role: "Empreendedor",
    comment: "A equipa transformou a minha ideia num negócio real. O site ficou incrível e muito rápido.",
    avatarUrl: "https://picsum.photos/id/1005/150/150"
  },
  {
    id: 2,
    name: "Ana Fernandes",
    role: "Diretora Comercial",
    comment: "Excelente atendimento e profissionalismo. O sistema automatizado poupou-nos horas de trabalho.",
    avatarUrl: "https://picsum.photos/id/338/150/150"
  },
  {
    id: 3,
    name: "João Silva",
    role: "Gestor de Eventos",
    comment: "O melhor custo-benefício do mercado. Recomendo vivamente o Plano Avançado.",
    avatarUrl: "https://picsum.photos/id/64/150/150"
  }
];