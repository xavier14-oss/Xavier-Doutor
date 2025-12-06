import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string[];
  icon: LucideIcon;
  image: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  isFeatured: boolean;
  color: string;
  buttonText: string;
}

export interface PortfolioItem {
  id: number;
  imageUrl: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  avatarUrl: string;
}