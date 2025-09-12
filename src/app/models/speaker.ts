import { Talk } from './talk';

export interface Speaker {
  id: number;
  name: string;
  title: string;
  company: string;
  bio: string;
  shortBio: string;
  avatar: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    website?: string;
  };
  expertise: string[];
  talks: Talk[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}
