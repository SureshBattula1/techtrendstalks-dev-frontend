import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss']
})
export class TeamComponent {
  teamMembers = [
    {
      id: 1,
      name: 'Alex Rodriguez',
      title: 'Founder & CEO',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
      bio: 'Visionary leader with 10+ years of experience in technology and business strategy.',
      skills: ['Leadership', 'Strategy', 'Product Vision'],
      socialLinks: {
        linkedin: 'https://linkedin.com/in/alexrodriguez',
        twitter: 'https://twitter.com/alexrodriguez',
        github: 'https://github.com/alexrodriguez'
      }
    },
    {
      id: 2,
      name: 'Sarah Chen',
      title: 'CTO & Lead Developer',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
      bio: 'Technical expert specializing in scalable architecture and emerging technologies.',
      skills: ['React', 'Node.js', 'Python', 'AWS'],
      socialLinks: {
        linkedin: 'https://linkedin.com/in/sarahchen',
        twitter: 'https://twitter.com/sarahchen',
        github: 'https://github.com/sarahchen'
      }
    },
    {
      id: 3,
      name: 'Marcus Johnson',
      title: 'Senior Frontend Developer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
      bio: 'Frontend specialist creating beautiful and intuitive user experiences.',
      skills: ['React', 'Vue.js', 'TypeScript', 'CSS'],
      socialLinks: {
        linkedin: 'https://linkedin.com/in/marcusjohnson',
        twitter: 'https://twitter.com/marcusjohnson',
        github: 'https://github.com/marcusjohnson'
      }
    },
    {
      id: 4,
      name: 'Emily Watson',
      title: 'UI/UX Designer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
      bio: 'Creative designer focused on user-centered design and digital innovation.',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      socialLinks: {
        linkedin: 'https://linkedin.com/in/emilywatson',
        twitter: 'https://twitter.com/emilywatson',
        behance: 'https://behance.net/emilywatson'
      }
    },
    {
      id: 5,
      name: 'David Kim',
      title: 'Backend Engineer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
      bio: 'Backend specialist building robust and scalable server-side solutions.',
      skills: ['Python', 'PostgreSQL', 'AWS', 'Docker'],
      socialLinks: {
        linkedin: 'https://linkedin.com/in/davidkim',
        twitter: 'https://twitter.com/davidkim',
        github: 'https://github.com/davidkim'
      }
    },
    {
      id: 6,
      name: 'Lisa Thompson',
      title: 'Project Manager',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
      bio: 'Experienced project manager ensuring successful delivery of complex projects.',
      skills: ['Project Management', 'Agile', 'Scrum', 'Client Relations'],
      socialLinks: {
        linkedin: 'https://linkedin.com/in/lisathompson',
        twitter: 'https://twitter.com/lisathompson'
      }
    }
  ];

  values = [
    {
      icon: '🎯',
      title: 'Technical Excellence',
      description: 'We maintain the highest standards of code quality and technical expertise.'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and open communication.'
    },
    {
      icon: '⚡',
      title: 'Innovation',
      description: 'We constantly explore new technologies and creative solutions.'
    },
    {
      icon: '🏆',
      title: 'Client Success',
      description: 'Your success is our success. We\'re committed to delivering exceptional results.'
    }
  ];

  benefits = [
    {
      icon: '👥',
      title: 'Collaborative Environment',
      description: 'Work with talented professionals in a supportive team culture.'
    },
    {
      icon: '🚀',
      title: 'Cutting-edge Projects',
      description: 'Work on innovative projects using the latest technologies.'
    },
    {
      icon: '📈',
      title: 'Growth Opportunities',
      description: 'Continuous learning and career development opportunities.'
    }
  ];
}
