// src/types/index.ts
export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
}

export interface HeroSection {
  name: string;
  title: string;
  tagline: string;
  profileImage: string;
}

export interface AboutMe {
  bio: string;
  email: string;
  phone: string;
  location: string;
  socials: {
    linkedin: string;
    twitter: string;
    github: string;
    website: string;
  };
}

export interface Service {
  title: string;
  description: string;
}

export interface Project {
  title: string;
  image: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}

export interface Blog {
  title: string;
  summary: string;
}

export interface Contact {
  message: string;
  email: string;
  phone: string;
}

export interface PortfolioData {
  templateId: string;
  heroSection: HeroSection;
  aboutMe: AboutMe;
  skills: string[];
  services: Service[];
  portfolio: Project[];
  testimonials: Testimonial[];
  blog: Blog;
  contact: Contact;
}

export interface Portfolio extends PortfolioData {
  id: string;
  userId: string;
  owner: {
    uid: string;
    email: string;
    displayName: string;
    photoURL: string | null;
  };
  isOwnPortfolio?: boolean;
  createdAt: any;
  updatedAt: any;
  // Rating-related properties
  views?: number;
  averageRating?: number;
  totalRatings?: number;
  ratingDistribution?: {
    [key: number]: number;
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export interface Rating {
  id: string;
  portfolioId: string;
  userId: string;
  rating: number;
  review?: string;
  createdAt: any;
  updatedAt: any;
  user: {
    displayName: string;
    photoURL?: string;
  };
}