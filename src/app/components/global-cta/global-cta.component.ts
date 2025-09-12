import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-global-cta',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="py-12">
      <div class="max-w-6xl mx-auto px-4 lg:px-6">
        <div class="global-cta-section">
          <div class="cta-content">
            <div class="cta-badge" *ngIf="badge">
              {{ badge }}
            </div>
            <h2 class="cta-title">{{ title }}</h2>
            <p class="cta-subtitle">{{ subtitle }}</p>
            <div class="cta-buttons">
              <a [routerLink]="primaryBtnLink" class="cta-primary-btn">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-4 h-4">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                <span>{{ primaryBtnText }}</span>
              </a>
              <a [routerLink]="secondaryBtnLink" class="cta-secondary-btn" *ngIf="secondaryBtnText">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-4 h-4">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                <span>{{ secondaryBtnText }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class GlobalCtaComponent {
  @Input() badge: string = 'Ready to Start?';
  @Input() title: string = 'Ready to Transform Your Business?';
  @Input() subtitle: string = "Let's discuss your requirements and create something amazing together. Our team is ready to help you succeed in 2024 and beyond.";
  @Input() primaryBtnText: string = 'Get Started Today';
  @Input() primaryBtnLink: string = '/contact';
  @Input() secondaryBtnText: string = 'View Our Work';
  @Input() secondaryBtnLink: string = '/projects';
}
