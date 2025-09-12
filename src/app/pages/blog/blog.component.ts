import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent {
  blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Development: Trends to Watch in 2024',
      excerpt: 'Explore the latest trends in web development including AI integration, WebAssembly, and modern frameworks.',
      author: 'Sarah Chen',
      date: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop',
      tags: ['React', 'AI', 'Web Development'],
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Building Scalable Microservices with Node.js',
      excerpt: 'Learn how to design and implement scalable microservices architecture using Node.js and Docker.',
      author: 'David Kim',
      date: '2024-01-10',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
      tags: ['Node.js', 'Microservices', 'Docker'],
      readTime: '8 min read'
    },
    {
      id: 3,
      title: 'UI/UX Design Principles for Modern Applications',
      excerpt: 'Discover essential design principles that create exceptional user experiences in modern applications.',
      author: 'Emily Watson',
      date: '2024-01-08',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
      tags: ['UI/UX', 'Design', 'Figma'],
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Optimizing React Performance: Best Practices',
      excerpt: 'Master the art of React performance optimization with proven techniques and tools.',
      author: 'Marcus Johnson',
      date: '2024-01-05',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
      tags: ['React', 'Performance', 'JavaScript'],
      readTime: '7 min read'
    },
    {
      id: 5,
      title: 'Cloud-Native Development with AWS',
      excerpt: 'A comprehensive guide to building cloud-native applications using AWS services.',
      author: 'Alex Rodriguez',
      date: '2024-01-03',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop',
      tags: ['AWS', 'Cloud', 'DevOps'],
      readTime: '10 min read'
    },
    {
      id: 6,
      title: 'Mobile App Development: React Native vs Flutter',
      excerpt: 'Compare React Native and Flutter to choose the best framework for your mobile app project.',
      author: 'Sarah Chen',
      date: '2024-01-01',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
      tags: ['React Native', 'Flutter', 'Mobile'],
      readTime: '9 min read'
    }
  ];

  selectedCategory = 'all';
  categories = ['all', 'Web Development', 'Mobile Development', 'Design', 'Cloud', 'AI/ML'];

  filterPosts() {
    if (this.selectedCategory === 'all') {
      return this.blogPosts;
    }
    return this.blogPosts.filter(post => 
      post.tags.some(tag => tag.toLowerCase().includes(this.selectedCategory.toLowerCase()))
    );
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  }
}
