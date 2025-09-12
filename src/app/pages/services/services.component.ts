import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services = [
    {
      icon: '💻',
      title: 'Software Development',
      description: 'Full-stack web applications built with modern technologies like React, Node.js, and Python.',
      features: ['React & Vue.js', 'Node.js & Python', 'Database Integration', 'API Development'],
      price: '$3,000 - $15,000',
      rating: 5
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
      features: ['React Native', 'Flutter', 'iOS & Android', 'App Store Deployment'],
      price: '$5,000 - $25,000',
      rating: 5
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that provide exceptional user experiences and drive conversions.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design'],
      price: '$2,000 - $8,000',
      rating: 5
    },
    {
      icon: '📊',
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies to grow your digital presence and reach your target audience.',
      features: ['SEO Optimization', 'Social Media Marketing', 'Content Strategy', 'Analytics'],
      price: '$1,500 - $5,000/month',
      rating: 5
    },
    {
      icon: '🛒',
      title: 'E-commerce Solutions',
      description: 'Complete online store solutions with payment integration and inventory management.',
      features: ['Shopify', 'WooCommerce', 'Payment Integration', 'Inventory Management'],
      price: '$4,000 - $20,000',
      rating: 5
    },
    {
      icon: '☁️',
      title: 'Cloud Infrastructure',
      description: 'Scalable cloud solutions using AWS, Google Cloud, and Azure for optimal performance.',
      features: ['AWS Setup', 'Auto Scaling', 'Security Configuration', 'Performance Optimization'],
      price: '$2,500 - $12,000',
      rating: 5
    }
  ];

  selectedCategory = 'all';
  categories = ['all', 'Development', 'Design', 'Marketing', 'Infrastructure'];

  filterServices() {
    if (this.selectedCategory === 'all') {
      return this.services;
    }
    return this.services.filter(service => 
      service.title.toLowerCase().includes(this.selectedCategory.toLowerCase())
    );
  }
}
