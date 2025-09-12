import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-tools',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './tools.component.html',
  styleUrls: ['./tools.component.scss']
})
export class ToolsComponent {
  tools = [
    {
      name: 'React DevTools',
      description: 'Browser extension for debugging React applications',
      category: 'Development',
      icon: '⚛️',
      url: 'https://react.dev/learn/react-developer-tools'
    },
    {
      name: 'Vue DevTools',
      description: 'Browser extension for debugging Vue.js applications',
      category: 'Development',
      icon: '🟢',
      url: 'https://devtools.vuejs.org/'
    },
    {
      name: 'Angular DevTools',
      description: 'Browser extension for debugging Angular applications',
      category: 'Development',
      icon: '🔴',
      url: 'https://angular.io/guide/devtools'
    },
    {
      name: 'Postman',
      description: 'API development and testing platform',
      category: 'Development',
      icon: '📮',
      url: 'https://www.postman.com/'
    },
    {
      name: 'Figma',
      description: 'Collaborative interface design tool',
      category: 'Design',
      icon: '🎨',
      url: 'https://www.figma.com/'
    },
    {
      name: 'Adobe XD',
      description: 'User experience design and prototyping tool',
      category: 'Design',
      icon: '💜',
      url: 'https://www.adobe.com/products/xd.html'
    },
    {
      name: 'Sketch',
      description: 'Digital design toolkit for Mac',
      category: 'Design',
      icon: '📝',
      url: 'https://www.sketch.com/'
    },
    {
      name: 'InVision',
      description: 'Digital product design platform',
      category: 'Design',
      icon: '👁️',
      url: 'https://www.invisionapp.com/'
    },
    {
      name: 'Google Analytics',
      description: 'Web analytics service',
      category: 'Analytics',
      icon: '📊',
      url: 'https://analytics.google.com/'
    },
    {
      name: 'Hotjar',
      description: 'User behavior analytics and feedback tool',
      category: 'Analytics',
      icon: '🔥',
      url: 'https://www.hotjar.com/'
    },
    {
      name: 'Mixpanel',
      description: 'Product analytics platform',
      category: 'Analytics',
      icon: '📈',
      url: 'https://mixpanel.com/'
    },
    {
      name: 'Amplitude',
      description: 'Product analytics for digital products',
      category: 'Analytics',
      icon: '📉',
      url: 'https://amplitude.com/'
    }
  ];

  selectedCategory = 'all';
  categories = ['all', 'Development', 'Design', 'Analytics'];

  filterTools() {
    if (this.selectedCategory === 'all') {
      return this.tools;
    }
    return this.tools.filter(tool => tool.category === this.selectedCategory);
  }
}
