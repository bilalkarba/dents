import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="relative bg-primary-900 text-white">
      <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-500 via-primary-400 to-accent-500"></div>

      <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <!-- Brand Column -->
          <div class="lg:col-span-1">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center">
                <svg class="w-5 h-5 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <span class="text-xl font-heading font-bold">Rabat Dental Center</span>
            </div>
            <p class="text-white/60 text-sm leading-relaxed mb-6">
              Votre clinique dentaire de confiance à Rabat. Soins d'excellence pour un sourire éclatant.
            </p>
            <div class="flex gap-3">
              @for (social of socialLinks; track social.name) {
                <a [href]="social.url"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70
                          transition-all duration-300 hover:bg-accent-500 hover:text-white hover:-translate-y-1"
                   [attr.aria-label]="social.name">
                  <div class="w-5 h-5" [innerHTML]="social.icon"></div>
                </a>
              }
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="font-heading font-bold text-lg mb-6 relative inline-block">
              Liens Rapides
              <span class="absolute -bottom-2 left-0 w-8 h-0.5 bg-accent-500"></span>
            </h3>
            <ul class="space-y-3">
              @for (link of quickLinks; track link.label) {
                <li>
                  <a [href]="link.href"
                     class="text-white/60 hover:text-accent-400 transition-colors duration-300 text-sm flex items-center gap-2 group">
                    <span class="w-1 h-1 rounded-full bg-accent-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {{ link.label }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h3 class="font-heading font-bold text-lg mb-6 relative inline-block">
              Contact
              <span class="absolute -bottom-2 left-0 w-8 h-0.5 bg-accent-500"></span>
            </h3>
            <ul class="space-y-4">
              @for (item of contactItems; track item.label) {
                <li class="flex items-start gap-3">
                  <div class="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" [innerHTML]="item.icon"></div>
                  <div>
                    <p class="text-white/80 text-sm font-medium">{{ item.label }}</p>
                    @for (line of item.lines; track line) {
                      <p class="text-white/50 text-sm">{{ line }}</p>
                    }
                  </div>
                </li>
              }
            </ul>
          </div>

          <!-- Working Hours -->
          <div>
            <h3 class="font-heading font-bold text-lg mb-6 relative inline-block">
              Horaires
              <span class="absolute -bottom-2 left-0 w-8 h-0.5 bg-accent-500"></span>
            </h3>
            <ul class="space-y-3">
              @for (hour of workingHours; track hour.day) {
                <li class="flex justify-between text-sm">
                  <span class="text-white/60">{{ hour.day }}</span>
                  <span class="text-white/80 font-medium">{{ hour.hours }}</span>
                </li>
              }
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-white/40 text-sm">
            &copy; {{ currentYear }} Rabat Dental Center - Dr. Wassim Korati. Tous droits réservés.
          </p>
          <div class="flex items-center gap-6">
            <a href="#" class="text-white/40 hover:text-white/60 transition-colors text-sm">Mentions légales</a>
            <a href="#" class="text-white/40 hover:text-white/60 transition-colors text-sm">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  constructor(private sanitizer: DomSanitizer) {}

  currentYear = new Date().getFullYear();

  socialLinks = [
    {
      name: 'Facebook',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`),
      url: '#'
    },
    {
      name: 'Instagram',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`),
      url: 'https://www.instagram.com/rabatdentalcenter/'
    },
    {
      name: 'LinkedIn',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`),
      url: '#'
    },
    {
      name: 'WhatsApp',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`),
      url: '#'
    },
  ];

  quickLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Nos Services', href: '#services' },
    { label: 'À Propos', href: '#about' },
    { label: 'Avis Patients', href: '#testimonials' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  contactItems = [
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`),
      label: 'Adresse',
      lines: ['Résidence Sakar, Rue Alexandrie', 'Imm. 2, Appt. 12, Rabat 10000'],
    },
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`),
      label: 'Téléphone',
      lines: ['+212 5 37 73 58 17'],
    },
    {
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`),
      label: 'Email',
      lines: ['contact@rabatdentalcenter.ma'],
    },
  ];

  workingHours = [
    { day: 'Lun - Ven', hours: '09:00 - 18:00' },
    { day: 'Samedi', hours: '09:00 - 14:00' },
    { day: 'Dimanche', hours: 'Fermé' },
  ];
}
