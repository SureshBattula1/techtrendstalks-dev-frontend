import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  selectedCategory = 'all';
  categories = ['all', 'E-commerce', 'Healthcare', 'Education', 'FinTech', 'Travel', 'Restaurant'];

  projects = [
    {
      id: 1,
      title: 'EcoShop - Sustainable E-commerce Platform',
      description: 'A modern e-commerce platform focused on sustainable products with advanced inventory management and payment processing.',
      category: 'E-commerce',
      client: 'EcoShop Inc.',
      duration: '4 months',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      status: 'completed'
    },
    {
      id: 2,
      title: 'MindfulMed - Healthcare Management App',
      description: 'Comprehensive healthcare management system for clinics with patient records, appointment scheduling, and telemedicine features.',
      category: 'Healthcare',
      client: 'MindfulMed Solutions',
      duration: '6 months',
      technologies: ['React Native', 'Python', 'PostgreSQL', 'AWS'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop',
      status: 'completed'
    },
    {
      id: 3,
      title: 'EduTech Learning Platform',
      description: 'Interactive learning platform with video courses, quizzes, and progress tracking for educational institutions.',
      category: 'Education',
      client: 'EduTech Academy',
      duration: '5 months',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'Redis'],
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
      status: 'completed'
    },
    {
      id: 4,
      title: 'SmartFinance - Personal Finance Tracker',
      description: 'Personal finance management app with budgeting, expense tracking, and investment portfolio management.',
      category: 'FinTech',
      client: 'SmartFinance Ltd.',
      duration: '3 months',
      technologies: ['Angular', 'Node.js', 'MongoDB', 'Plaid API'],
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
      status: 'completed'
    },
    {
      id: 5,
      title: 'TravelBuddy - Trip Planning Platform',
      description: 'Comprehensive travel planning platform with itinerary management, booking integration, and social features.',
      category: 'Travel',
      client: 'TravelBuddy Co.',
      duration: '7 months',
      technologies: ['React', 'Express.js', 'PostgreSQL', 'Google Maps API'],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      status: 'completed'
    },
    {
      id: 6,
      title: 'FoodieHub - Restaurant Management System',
      description: 'Complete restaurant management solution with order processing, inventory management, and customer analytics.',
      category: 'Restaurant',
      client: 'FoodieHub Chain',
      duration: '4 months',
      technologies: ['React', 'Django', 'PostgreSQL', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      status: 'completed'
    }
  ];

  filterProjects() {
    if (this.selectedCategory === 'all') {
      return this.projects;
    }
    return this.projects.filter(project => project.category === this.selectedCategory);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-yellow-500';
      case 'planned': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      case 'planned': return 'Planned';
      default: return 'Unknown';
    }
  }
}
