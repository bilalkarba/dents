import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Service {
  title: string;
  description: string;
  icon: SafeHtml;
}

@Component({
  selector: 'app-services',
  standalone: true,
  template: `
    <section id="services" class="relative py-20 md:py-28 bg-white overflow-hidden">
      <!-- Background Decor -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-medical-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-64 h-64 bg-accent-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div class="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <span class="text-accent-500 font-semibold text-sm uppercase tracking-widest">Nos Services</span>
          <h2 class="section-title mt-3">Soins dentaires complets</h2>
          <p class="section-subtitle">Des solutions adaptées à chaque besoin pour votre santé bucco-dentaire</p>
        </div>

        <!-- Services Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          @for (service of services; track service.title; let i = $index) {
            <div class="group relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 card-hover"
                 style="animation: slideUp 0.6s ease-out {{ i * 0.1 }}s both;">
              <!-- Hover Gradient -->
              <div class="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <!-- Content -->
              <div class="relative z-10">
                <!-- Icon -->
                <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-medical-blue-50 to-accent-50 flex items-center justify-center mb-6
                            group-hover:bg-white/20 transition-all duration-500 group-hover:scale-110">
                  <div class="w-7 h-7 text-primary-500" [innerHTML]="service.icon"></div>
                </div>

                <h3 class="text-xl font-heading font-bold text-primary-500 mb-3 group-hover:text-white transition-colors duration-300">
                  {{ service.title }}
                </h3>

                <p class="text-gray-600 leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                  {{ service.description }}
                </p>

                <!-- Learn More Link -->
                <div class="mt-6 flex items-center gap-2 text-accent-500 font-medium text-sm
                            group-hover:text-white transition-colors duration-300">
                  <span>En savoir plus</span>
                  <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" x2="19" y1="12" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class ServicesComponent {
  constructor(private sanitizer: DomSanitizer) {}

  services: Service[] = [
    {
      title: 'Implants Dentaires',
      description: 'Solution définitive pour remplacer les dents manquantes avec des implants en titane de dernière génération.',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0v-6a4 4 0 0 1 4-4z"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="M8 12h8"/></svg>`),
    },
    {
      title: 'Orthodontie',
      description: 'Traitements orthodontiques modernes : bagues esthétiques, aligneurs transparents pour adultes et enfants.',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12c0-2 2-4 4-4s4 2 4 4"/><path d="M12 8v8"/></svg>`),
    },
    {
      title: 'Blanchiment Dentaire',
      description: 'Retrouvez un sourire éclatant grâce à nos traitements de blanchiment professionnels sécurisés.',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 22v-4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M22 12h-4"/><path d="M7.76 7.76l-2.83-2.83"/><path d="M19.07 4.93l-2.83 2.83"/><circle cx="12" cy="12" r="3"/></svg>`),
    },
    {
      title: 'Détartrage & Nettoyage',
      description: 'Soins d\'hygiène professionnels pour prévenir les caries et les maladies parodontales.',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6v14"/><path d="M16 6v14"/><path d="M6 20h12"/><path d="M2 10h20"/><path d="M6 3l1-1 1 1"/><path d="M16 3l1-1 1 1"/></svg>`),
    },
    {
      title: 'Soins d\'Urgence',
      description: 'Prise en charge rapide des urgences dentaires : douleurs, infections, traumatismes.',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`),
    },
    {
      title: 'Couronnes & Bridges',
      description: 'Restaurations esthétiques en céramique pour redonner fonction et beauté à votre sourire.',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`),
    },
  ];
}
