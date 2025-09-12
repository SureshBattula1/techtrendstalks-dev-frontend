import { Component, OnInit, AfterViewInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroComponent } from '../../components/hero/hero.component';
import { FeaturedTalksComponent } from '../../components/featured-talks/featured-talks.component';
import { GlobalCtaComponent } from '../../components/global-cta/global-cta.component';
import { ScrollToTopService } from '../../services/scroll-to-top.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    HeroComponent, 
    FeaturedTalksComponent,
    GlobalCtaComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {
  // Scroll progress for the progress bar
  scrollProgress = 0;

  services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Modern, responsive websites and web applications built with cutting-edge 2024/2025 technologies.',
      features: ['React 18 & Next.js 14', 'Angular 17 & Vue 3', 'Node.js & Python', 'Database Design & API Integration'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android platforms with latest frameworks.',
      features: ['React Native 0.73', 'Flutter 3.16', 'iOS 17 & Android 14', 'App Store Deployment'],
      color: 'from-green-500 to-blue-500'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that provide exceptional user experiences with modern design systems.',
      features: ['User Research & Testing', 'Wireframing & Prototyping', 'Visual Design & Branding', 'Design Systems'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and DevOps solutions for optimal performance and security.',
      features: ['AWS & Azure Cloud', 'Docker & Kubernetes', 'CI/CD Pipelines', 'Monitoring & Security'],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: '🤖',
      title: 'AI & Machine Learning',
      description: 'Cutting-edge AI and ML solutions to automate and optimize your business processes.',
      features: ['ChatGPT Integration', 'Custom AI Models', 'Data Analytics', 'Process Automation'],
      color: 'from-indigo-500 to-purple-600'
    },
    {
      icon: '🔗',
      title: 'Web3 & Blockchain',
      description: 'Next-generation Web3 applications and blockchain solutions for the decentralized future.',
      features: ['Smart Contracts', 'DeFi Applications', 'NFT Marketplaces', 'Blockchain Integration'],
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  stats = [
    { number: '5+', label: 'Projects Completed', icon: '🎯' },
    { number: '5+', label: 'Happy Clients', icon: '😊' },
    { number: '1+', label: 'Years Experience', icon: '⏰' },
    { number: '12+', label: 'Team Members', icon: '👥' },
    { number: '99%', label: 'Client Satisfaction', icon: '⭐' },
    { number: '24/7', label: 'Support Available', icon: '🛡️' }
  ];

  testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CTO, TechCorp',
      content: 'Tech Trends Talks transformed our digital presence completely. Their expertise in 2024 technologies and dedication are unmatched.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      name: 'Michael Chen',
      position: 'Founder, StartupXYZ',
      content: 'Working with Tech Trends Talks was a game-changer for our startup. They delivered beyond our expectations with cutting-edge solutions.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      position: 'Marketing Director, GrowthCo',
      content: 'The team at Tech Trends Talks is incredibly professional and creative. They truly understand modern business needs and deliver exceptional results.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 5
    }
  ];

  technologies = [
    { name: 'React 18', icon: '⚛️', level: 98 },
    { name: 'Angular 17', icon: '🔴', level: 95 },
    { name: 'Vue 3', icon: '🟢', level: 92 },
    { name: 'Node.js', icon: '🟢', level: 96 },
    { name: 'Python', icon: '🐍', level: 94 },
    { name: 'AWS Cloud', icon: '☁️', level: 93 },
    { name: 'Docker', icon: '🐳', level: 91 },
    { name: 'Kubernetes', icon: '⚓', level: 89 },
    { name: 'AI/ML', icon: '🤖', level: 90 }
  ];

  blogPosts = [
    {
      title: 'The Future of Web Development in 2024-2025',
      excerpt: 'Explore the latest trends and technologies shaping the future of web development, from AI integration to Web3.',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop',
      category: 'Web Development',
      date: '2024-01-15',
      readTime: '8 min read'
    },
    {
      title: 'Building Scalable Mobile Applications with Flutter 3.16',
      excerpt: 'Learn the best practices for creating mobile apps that scale with your business using the latest Flutter framework.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
      category: 'Mobile Development',
      date: '2024-01-10',
      readTime: '10 min read'
    },
    {
      title: 'AI Integration in Modern Web Applications',
      excerpt: 'Discover how to integrate AI and machine learning into your web applications for enhanced user experiences.',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
      category: 'AI & ML',
      date: '2024-01-05',
      readTime: '12 min read'
    }
  ];

  achievements = [
    {
      icon: '🏆',
      title: 'Best Web Development Agency 2024',
      description: 'Awarded by TechAwards for outstanding web development services and innovation.'
    },
    {
      icon: '⭐',
      title: '5-Star Rating on Clutch',
      description: 'Consistently rated 5 stars by our satisfied clients across all projects.'
    },
    {
      icon: '🚀',
      title: 'Fastest Growing Tech Company',
      description: 'Recognized as one of the fastest-growing tech companies in the region for 2024.'
    }
  ];

  // Trending 2024/2025 technologies
  trendingTechnologies = [
    'AI & Machine Learning', 'Web3 & Blockchain', 'Edge Computing', 
    'Progressive Web Apps', 'Microservices', 'Serverless Architecture',
    'DevOps & CI/CD', 'Cybersecurity', 'IoT Integration'
  ];

  constructor(private scrollToTopService: ScrollToTopService) { }

  ngOnInit(): void {
    // Initialize any data or services
  }

  ngAfterViewInit(): void {
    // Initialize scroll animations after view is loaded
    this.initScrollAnimations();
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(): void {
    // Update scroll progress
    this.updateScrollProgress();
    
    // Trigger scroll animations
    this.triggerScrollAnimations();
  }

  private updateScrollProgress(): void {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = (scrollTop / docHeight) * 100;
    
    // Update CSS custom property for the progress bar
    document.documentElement.style.setProperty('--scroll-width', `${this.scrollProgress}%`);
  }

  private initScrollAnimations(): void {
    // Add scroll-animate class to elements that should animate on scroll
    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach((element, index) => {
      (element as HTMLElement).style.animationDelay = `${index * 0.1}s`;
    });
  }

  private triggerScrollAnimations(): void {
    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach(element => {
      const rect = element.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isVisible) {
        element.classList.add('animate');
      }
    });
  }

  getStars(rating: number): number[] {
    return Array.from({ length: rating }, (_, i) => i + 1);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  // Method to handle service card clicks
  onServiceClick(service: any): void {
    console.log('Service clicked:', service.title);
    // Add navigation or modal logic here
  }

  // Method to handle blog post clicks
  onBlogPostClick(post: any): void {
    console.log('Blog post clicked:', post.title);
    // Add navigation logic here
  }

  // Method to handle testimonial clicks
  onTestimonialClick(testimonial: any): void {
    console.log('Testimonial clicked:', testimonial.name);
    // Add modal or navigation logic here
  }

  // Method to handle achievement clicks
  onAchievementClick(achievement: any): void {
    console.log('Achievement clicked:', achievement.title);
    // Add modal or navigation logic here
  }

  // Method to get current year for dynamic content
  getCurrentYear(): number {
    return new Date().getFullYear();
  }

  // Method to check if element is in viewport
  isInViewport(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  // Method to add floating animation to elements
  addFloatingAnimation(): void {
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
      (element as HTMLElement).style.animationDelay = `${index * 0.5}s`;
    });
  }

  // Method to handle smooth scrolling to sections
  scrollToSection(sectionId: string): void {
    this.scrollToTopService.scrollToElement(sectionId);
  }

  // Method to handle contact form submission
  onContactSubmit(): void {
    console.log('Contact form submitted');
    // Add form submission logic here
  }

  // Method to handle project inquiry
  onProjectInquiry(): void {
    console.log('Project inquiry submitted');
    // Add inquiry logic here
  }
}
