import { Component, HostListener } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgClass],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
            [ngClass]="{'bg-white/95 backdrop-blur-md shadow-lg': isScrolled, 'bg-transparent': !isScrolled}">
      <nav class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <a href="#" class="flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center
                        transition-transform duration-300 group-hover:scale-110">
              <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/>
              </svg>
            </div>
            <div class="hidden sm:block">
              <h1 class="text-lg font-heading font-bold transition-colors duration-300"
                  [ngClass]="{'text-primary-500': isScrolled, 'text-white': !isScrolled}">
                Rabat Dental Center
              </h1>
              <p class="text-xs transition-colors duration-300"
                 [ngClass]="{'text-gray-500': isScrolled, 'text-white/80': !isScrolled}">
                Dr. Wassim Korati
              </p>
            </div>
          </a>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center gap-8">
            @for (link of navLinks; track link.label) {
              <a [href]="link.href"
                 class="text-sm font-medium transition-all duration-300 hover:text-accent-500 relative group"
                 [ngClass]="{'text-gray-700': isScrolled, 'text-white': !isScrolled}">
                {{ link.label }}
                <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            }
            <a href="#appointment" class="btn-accent text-sm px-6 py-2.5">
              Prendre Rendez-vous
            </a>
          </div>

          <!-- Mobile Menu Button -->
          <button (click)="toggleMobileMenu()"
                  class="lg:hidden p-2 rounded-lg transition-colors duration-300"
                  [ngClass]="{'text-gray-700 hover:bg-gray-100': isScrolled, 'text-white hover:bg-white/10': !isScrolled}"
                  aria-label="Menu">
            @if (!mobileOpen) {
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
              </svg>
            } @else {
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            }
          </button>
        </div>

        <!-- Mobile Navigation -->
        @if (mobileOpen) {
          <div class="lg:hidden bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 mb-4 animate-slide-down">
            <div class="flex flex-col gap-4">
              @for (link of navLinks; track link.label) {
                <a [href]="link.href"
                   (click)="mobileOpen = false"
                   class="text-gray-700 font-medium hover:text-accent-500 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50">
                  {{ link.label }}
                </a>
              }
              <a href="#appointment" (click)="mobileOpen = false"
                 class="btn-accent text-sm text-center">
                Prendre Rendez-vous
              </a>
            </div>
          </div>
        }
      </nav>
    </header>
  `
})
export class HeaderComponent {
  isScrolled = false;
  mobileOpen = false;

  navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'À Propos', href: '#about' },
    { label: 'Avis', href: '#testimonials' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu() {
    this.mobileOpen = !this.mobileOpen;
  }
}
