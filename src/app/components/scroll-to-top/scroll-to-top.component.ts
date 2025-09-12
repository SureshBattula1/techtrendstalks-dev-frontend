import { Component, OnInit, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      class="scroll-to-top-btn" 
      [class.scroll-to-top-visible]="isVisible"
      (click)="scrollToTop()"
      aria-label="Scroll to top of page"
      title="Scroll to top">
      <svg class="scroll-to-top-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
    </button>
  `,
  styleUrls: ['./scroll-to-top.component.scss']
})
export class ScrollToTopComponent implements OnInit, OnDestroy {
  isVisible = true; // Temporarily set to true for debugging
  private scrollThreshold = 200; // Reduced threshold for mobile

  ngOnInit(): void {
    console.log('ScrollToTopComponent initialized');
    this.checkScrollPosition();
  }

  ngOnDestroy(): void {
    console.log('ScrollToTopComponent destroyed');
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(): void {
    this.checkScrollPosition();
  }

  @HostListener('window:resize', ['$event'])
  onWindowResize(): void {
    this.checkScrollPosition();
  }

  private checkScrollPosition(): void {
    const scrollTop = window.pageYOffset || 
                     document.documentElement.scrollTop || 
                     document.body.scrollTop || 0;
    
    const shouldBeVisible = scrollTop > this.scrollThreshold;
    
    if (this.isVisible !== shouldBeVisible) {
      this.isVisible = shouldBeVisible;
      console.log('ScrollToTop visibility changed:', this.isVisible, 'Scroll position:', scrollTop);
    }
  }

  scrollToTop(): void {
    console.log('ScrollToTop clicked');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
