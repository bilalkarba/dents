import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Reason {
  icon: SafeHtml;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  template: `
    <section class="relative py-20 md:py-28 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
      <!-- Decorative Elements -->
      <div class="absolute top-20 right-20 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 left-20 w-60 h-60 bg-medical-blue-400/10 rounded-full blur-3xl"></div>

      <div class="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <span class="text-accent-400 font-semibold text-sm uppercase tracking-widest">Pourquoi Nous Choisir</span>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-4 mt-3">
            L'excellence à votre service
          </h2>
          <p class="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Ce qui fait de Rabat Dental Center le choix de confiance pour votre santé dentaire
          </p>
        </div>

        <!-- Google Rating Banner -->
        <div class="max-w-2xl mx-auto mb-16">
          <div class="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center">
            <div class="flex items-center justify-center gap-2 mb-3">
              <span class="text-4xl font-heading font-bold text-white">4.9</span>
              <span class="text-white/70 text-lg">/ 5</span>
            </div>
            <div class="flex items-center justify-center gap-1 mb-3">
              @for (star of [1,2,3,4,5]; track star) {
                <svg class="w-7 h-7 text-yellow-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              }
            </div>
            <p class="text-white/80 font-medium">Note Google - Plus de 500 avis vérifiés</p>
          </div>
        </div>

        <!-- Reasons Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          @for (reason of reasons; track reason.title; let i = $index) {
            <div class="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10
                        transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-2"
                 style="animation: slideUp 0.6s ease-out {{ i * 0.1 }}s both;">

              <!-- Icon -->
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                   [style]="'background: ' + reason.color + '20'"
                   [innerHTML]="reason.icon">
              </div>

              <h3 class="text-xl font-heading font-bold text-white mb-3">
                {{ reason.title }}
              </h3>

              <p class="text-white/60 leading-relaxed">
                {{ reason.description }}
              </p>
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class WhyChooseUsComponent {
  constructor(private sanitizer: DomSanitizer) {}

  reasons: Reason[] = [
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg class="w-7 h-7 text-yellow-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`),
      title: '4.9/5 sur Google',
      description: 'Reconnu par nos patients avec une note exceptionnelle, témoignant de notre engagement pour des soins de qualité.',
      color: '#f59e0b',
    },
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg class="w-7 h-7 text-blue-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`),
      title: 'Équipe Expérimentée',
      description: 'Une équipe de professionnels qualifiés avec plus de 15 ans d\'expérience collective en soins dentaires.',
      color: '#3b82f6',
    },
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg class="w-7 h-7 text-green-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`),
      title: 'Équipement Moderne',
      description: 'Technologie de pointe : radiographie numérique 3D, laser dentaire, fauteuils dernière génération.',
      color: '#10b981',
    },
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg class="w-7 h-7 text-purple-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`),
      title: 'Support Multilingue',
      description: 'Accueil en français, arabe, anglais et amazigh pour une communication sans barrières.',
      color: '#8b5cf6',
    },
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg class="w-7 h-7 text-pink-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`),
      title: 'Localisation Centrale',
      description: 'Situé au cœur de Rabat, facilement accessible en transport et avec parking à proximité.',
      color: '#ec4899',
    },
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg class="w-7 h-7 text-yellow-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 6 9 6 9z"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 18 9 18 9z"/><path d="M4 22h16"/><path d="M10 22V2h4v20"/><path d="M8 22V12h8v10"/></svg>`),
      title: 'Soins Premium',
      description: 'Des matériaux et techniques de haute qualité pour des résultats durables et esthétiques.',
      color: '#f59e0b',
    },
  ];
}
