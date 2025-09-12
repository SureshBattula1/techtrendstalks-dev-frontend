import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Talk } from '../models/talk';
import { Speaker } from '../models/speaker';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private speakers: Speaker[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Senior Software Engineer',
      company: 'Google',
      bio: 'Sarah is a passionate software engineer with 8+ years of experience in full-stack development. She specializes in React, Node.js, and cloud technologies.',
      shortBio: 'Senior Software Engineer at Google',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/sarahjohnson',
        twitter: 'https://twitter.com/sarahjohnson',
        github: 'https://github.com/sarahjohnson'
      },
      expertise: ['React', 'Node.js', 'TypeScript', 'AWS'],
      talks: [],
      featured: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'AI Research Scientist',
      company: 'OpenAI',
      bio: 'Michael is a leading AI researcher with expertise in machine learning, deep learning, and natural language processing.',
      shortBio: 'AI Research Scientist at OpenAI',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/michaelchen',
        twitter: 'https://twitter.com/michaelchen',
        github: 'https://github.com/michaelchen'
      },
      expertise: ['Machine Learning', 'Deep Learning', 'Python', 'TensorFlow'],
      talks: [],
      featured: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      title: 'Mobile Developer',
      company: 'Apple',
      bio: 'Emily is an experienced mobile developer specializing in iOS and Android development with a focus on user experience.',
      shortBio: 'Mobile Developer at Apple',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/emilyrodriguez',
        twitter: 'https://twitter.com/emilyrodriguez',
        github: 'https://github.com/emilyrodriguez'
      },
      expertise: ['iOS', 'Android', 'Swift', 'Kotlin'],
      talks: [],
      featured: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    }
  ];

  private talks: Talk[] = [
    {
      id: 1,
      title: 'Building Scalable React Applications',
      description: 'Learn how to build large-scale React applications with modern architecture patterns, state management, and performance optimization techniques.',
      shortDescription: 'Modern React architecture and performance optimization',
      speaker: this.speakers[0],
      speakerId: 1,
      category: 'Web Development',
      tags: ['React', 'JavaScript', 'Performance', 'Architecture'],
      duration: 45,
      level: 'Intermediate',
      date: '2024-02-15',
      time: '14:00',
      location: 'San Francisco, CA',
      isOnline: true,
      maxAttendees: 200,
      currentAttendees: 150,
      thumbnail: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=225&fit=crop',
      videoUrl: 'https://example.com/video1',
      slidesUrl: 'https://example.com/slides1',
      resources: ['https://github.com/example/react-scalable'],
      status: 'upcoming',
      featured: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    },
    {
      id: 2,
      title: 'Introduction to Machine Learning',
      description: 'A comprehensive introduction to machine learning concepts, algorithms, and practical applications in real-world scenarios.',
      shortDescription: 'ML fundamentals and practical applications',
      speaker: this.speakers[1],
      speakerId: 2,
      category: 'AI & Machine Learning',
      tags: ['Machine Learning', 'Python', 'AI', 'Data Science'],
      duration: 60,
      level: 'Beginner',
      date: '2024-02-20',
      time: '10:00',
      location: 'New York, NY',
      isOnline: true,
      maxAttendees: 300,
      currentAttendees: 280,
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop',
      videoUrl: 'https://example.com/video2',
      slidesUrl: 'https://example.com/slides2',
      resources: ['https://github.com/example/ml-intro'],
      status: 'upcoming',
      featured: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    },
    {
      id: 3,
      title: 'Mobile App Development Best Practices',
      description: 'Discover the best practices for developing high-quality mobile applications for both iOS and Android platforms.',
      shortDescription: 'Mobile development best practices',
      speaker: this.speakers[2],
      speakerId: 3,
      category: 'Mobile Development',
      tags: ['Mobile', 'iOS', 'Android', 'Development'],
      duration: 50,
      level: 'Intermediate',
      date: '2024-02-25',
      time: '16:00',
      location: 'Austin, TX',
      isOnline: false,
      maxAttendees: 150,
      currentAttendees: 120,
      thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=225&fit=crop',
      videoUrl: 'https://example.com/video3',
      slidesUrl: 'https://example.com/slides3',
      resources: ['https://github.com/example/mobile-best-practices'],
      status: 'upcoming',
      featured: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    }
  ];

  getTalks(): Observable<Talk[]> {
    return of(this.talks);
  }

  getTalk(id: number): Observable<Talk | undefined> {
    return of(this.talks.find(talk => talk.id === id));
  }

  getFeaturedTalks(): Observable<Talk[]> {
    return of(this.talks.filter(talk => talk.featured));
  }

  getSpeakers(): Observable<Speaker[]> {
    return of(this.speakers);
  }

  getSpeaker(id: number): Observable<Speaker | undefined> {
    return of(this.speakers.find(speaker => speaker.id === id));
  }

  getFeaturedSpeakers(): Observable<Speaker[]> {
    return of(this.speakers.filter(speaker => speaker.featured));
  }
}
