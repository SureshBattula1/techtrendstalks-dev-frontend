import { Component, OnInit, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  isScrolled = false;
  isDarkMode = false;
  isNavbarHidden = false;
  isLoading = false;
  lastScrollTop = 0;
  private destroy$ = new Subject<void>();

  constructor(private router: Router) {
    // Initialize theme from localStorage or system preference
    this.initializeTheme();
  }

  ngOnInit(): void {
    // Add scroll event listener
    this.handleScroll();
    
    // Listen to route changes for active state
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      // Close mobile menu on route change
      if (this.isMenuOpen) {
        this.closeMenu();
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(): void {
    this.handleScroll();
  }

  @HostListener('window:resize', ['$event'])
  onWindowResize(): void {
    // Close mobile menu on window resize
    if (window.innerWidth > 1024 && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  private handleScroll(): void {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Update scrolled state
    this.isScrolled = scrollTop > 50;
    
    // Hide/show navbar on scroll (optional feature)
    if (scrollTop > this.lastScrollTop && scrollTop > 100) {
      // Scrolling down
      this.isNavbarHidden = true;
    } else {
      // Scrolling up
      this.isNavbarHidden = false;
    }
    
    this.lastScrollTop = scrollTop;
  }

  private initializeTheme(): void {
    // Check localStorage first
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
      this.isDarkMode = savedTheme === 'dark';
    } else {
      // Check system preference
      this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    
    this.applyTheme();
  }

  private applyTheme(): void {
    if (this.isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    
    // Add loading state for theme transition
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 300);
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    
    // Prevent body scroll when mobile menu is open
    if (this.isMenuOpen) {
      document.body.style.overflow = 'hidden';
      // Add focus trap for accessibility
      this.trapFocus();
    } else {
      document.body.style.overflow = '';
      // Remove focus trap
      this.removeFocusTrap();
    }
  }

  closeMenu(): void {
    if (this.isMenuOpen) {
      this.isMenuOpen = false;
      document.body.style.overflow = '';
      this.removeFocusTrap();
    }
  }

  // Focus trap for mobile menu accessibility
  private trapFocus(): void {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
      const focusableElements = mobileMenu.querySelectorAll(
        'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
      );
      
      if (focusableElements.length > 0) {
        (focusableElements[0] as HTMLElement).focus();
      }
    }
  }

  private removeFocusTrap(): void {
    // Return focus to the hamburger button
    const hamburgerButton = document.querySelector('.mobile-menu-btn') as HTMLElement;
    if (hamburgerButton) {
      hamburgerButton.focus();
    }
  }

  // Check if current route is active
  isActiveRoute(route: string): boolean {
    const currentUrl = this.router.url;
    
    if (route === '/') {
      // For home route, only active if we're exactly at root
      return currentUrl === '/' || currentUrl === '';
    } else {
      // For other routes, check for exact match
      return currentUrl === route;
    }
  }

  // Smooth scroll to section (for anchor links)
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  }

  // Handle keyboard navigation
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.isMenuOpen) {
      if (event.key === 'Escape') {
        this.closeMenu();
      }
    }
  }

  // Add loading state (for future use)
  setLoading(loading: boolean): void {
    this.isLoading = loading;
  }
}
