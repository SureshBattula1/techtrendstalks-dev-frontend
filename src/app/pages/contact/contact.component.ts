import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent, FooterComponent],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  contactForm = {
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    budget: '',
    timeline: '',
    projectType: ''
  };

  isSubmitting = false;
  isSubmitted = false;

  contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      value: 'hello@techtrendstalks.com',
      description: 'Send us an email anytime',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: '📞',
      title: 'Call Us',
      value: '+1 (555) 123-4567',
      description: 'Mon-Fri from 8am to 6pm',
      color: 'from-green-500 to-blue-500'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      value: '123 Tech Street, San Francisco, CA 94105',
      description: 'United States',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/company/techtrendstalks',
      icon: '💼',
      color: 'from-blue-600 to-blue-700'
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/techtrendstalks',
      icon: '🐦',
      color: 'from-blue-400 to-blue-500'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/techtrendstalks',
      icon: '🐙',
      color: 'from-gray-700 to-gray-800'
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/techtrendstalks',
      icon: '📸',
      color: 'from-pink-500 to-purple-500'
    }
  ];

  projectTypes = [
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'Digital Marketing',
    'Cloud Solutions',
    'Consultation',
    'Other'
  ];

  budgets = [
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+',
    'Not sure yet'
  ];

  timelines = [
    '1-2 weeks',
    '1-2 months',
    '3-6 months',
    '6+ months',
    'Not sure yet'
  ];

  faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer comprehensive digital solutions including web development, mobile apps, UI/UX design, digital marketing, and cloud infrastructure services.'
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity. Simple websites take 2-4 weeks, while complex applications can take 3-6 months or more.'
    },
    {
      question: 'Do you provide ongoing support?',
      answer: 'Yes, we offer maintenance and support packages to ensure your project continues to perform optimally after launch.'
    },
    {
      question: 'What is your development process?',
      answer: 'We follow an agile methodology with regular client communication, iterative development, and continuous feedback throughout the project.'
    }
  ];

  ngOnInit() {
    // Add any initialization logic here
  }

  onSubmit(): void {
    if (this.isSubmitting) return;
    
    this.isSubmitting = true;
    
    // Simulate API call
    setTimeout(() => {
      console.log('Contact form submitted:', this.contactForm);
      this.isSubmitting = false;
      this.isSubmitted = true;
      
      // Reset form after successful submission
      setTimeout(() => {
        this.resetForm();
        this.isSubmitted = false;
      }, 3000);
    }, 1500);
  }

  resetForm(): void {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: '',
      budget: '',
      timeline: '',
      projectType: ''
    };
  }

  isFormValid(): boolean {
    return !!(
      this.contactForm.name &&
      this.contactForm.email &&
      this.contactForm.subject &&
      this.contactForm.message
    );
  }
}
