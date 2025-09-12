export interface Talk {
  id: number;
  title: string;
  description: string;
  shortDescription: string;
  speaker: Speaker;
  speakerId: number;
  category: string;
  tags: string[];
  duration: number; // in minutes
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  date: string;
  time: string;
  location: string;
  isOnline: boolean;
  maxAttendees: number;
  currentAttendees: number;
  thumbnail: string;
  videoUrl?: string;
  slidesUrl?: string;
  resources: string[];
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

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
