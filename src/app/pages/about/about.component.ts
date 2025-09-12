import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { GlobalCtaComponent } from '../../components/global-cta/global-cta.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent, GlobalCtaComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  stats = [
    { number: '250+', label: 'Projects Completed', icon: '🎯' },
    { number: '180+', label: 'Happy Clients', icon: '😊' },
    { number: '8+', label: 'Years Experience', icon: '⏰' },
    { number: '12+', label: 'Team Members', icon: '👥' }
  ];

  values = [
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering exceptional results that exceed expectations.',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and building strong partnerships with our clients.',
      color: 'from-green-500 to-blue-500'
    },
    {
      icon: '⚡',
      title: 'Innovation',
      description: 'We stay ahead of the curve by embracing cutting-edge technologies and creative solutions.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🏆',
      title: 'Quality',
      description: 'Quality is at the heart of everything we do, from code to customer service.',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  timeline = [
    {
      year: '2016',
      title: 'Company Founded',
      description: 'Started with a vision to transform ideas into digital reality.',
      icon: '🚀'
    },
    {
      year: '2018',
      title: 'First Major Project',
      description: 'Successfully delivered our first enterprise-level application.',
      icon: '💼'
    },
    {
      year: '2020',
      title: 'Team Expansion',
      description: 'Grew our team to 8 talented professionals across different domains.',
      icon: '👥'
    },
    {
      year: '2022',
      title: 'International Reach',
      description: 'Started serving clients from 15+ countries worldwide.',
      icon: '🌍'
    },
    {
      year: '2024',
      title: 'Innovation Hub',
      description: 'Established as a leading technology innovation hub.',
      icon: '🏢'
    }
  ];

  testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CTO, TechCorp',
      content: 'Tech Trends Talks transformed our digital presence completely. Their expertise and dedication are unmatched.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      name: 'Michael Chen',
      position: 'Founder, StartupXYZ',
      content: 'Working with Tech Trends Talks was a game-changer for our startup. They delivered beyond our expectations.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      position: 'Marketing Director, GrowthCo',
      content: 'The team at Tech Trends Talks is incredibly professional and creative. They truly understand our business needs.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 5
    }
  ];

  technologies = [
    { name: 'React', icon: '⚛️', level: 95 },
    { name: 'Angular', icon: '🔴', level: 90 },
    { name: 'Vue.js', icon: '🟢', level: 85 },
    { name: 'Node.js', icon: '🟢', level: 92 },
    { name: 'Python', icon: '🐍', level: 88 },
    { name: 'AWS', icon: '☁️', level: 87 },
    { name: 'Docker', icon: '🐳', level: 83 },
    { name: 'MongoDB', icon: '🍃', level: 89 }
  ];

  achievements = [
    {
      icon: '🏆',
      title: 'Best Web Development Agency 2023',
      description: 'Awarded by TechAwards for outstanding web development services.'
    },
    {
      icon: '⭐',
      title: '5-Star Rating on Clutch',
      description: 'Consistently rated 5 stars by our satisfied clients.'
    },
    {
      icon: '🚀',
      title: 'Fastest Growing Tech Company',
      description: 'Recognized as one of the fastest-growing tech companies in the region.'
    },
    {
      icon: '💡',
      title: 'Innovation Excellence Award',
      description: 'Awarded for innovative solutions and cutting-edge technology implementation.'
    }
  ];

  ngOnInit() {
    // Add any initialization logic here
  }

  getStars(rating: number): number[] {
    return Array.from({ length: rating }, (_, i) => i + 1);
  }
}
