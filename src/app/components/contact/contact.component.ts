import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <section id="contact" class="relative py-20 md:py-28 bg-white overflow-hidden">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <span class="text-accent-500 font-semibold text-sm uppercase tracking-widest">Contact</span>
          <h2 class="section-title mt-3">Prenez contact avec nous</h2>
          <p class="section-subtitle">Nous sommes à votre écoute pour répondre à toutes vos questions</p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <!-- Contact Info -->
          <div class="space-y-8">
            @for (info of contactInfo; track info.title) {
              <div class="flex items-start gap-5 group">
                <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-medical-blue-50 to-accent-50 flex items-center justify-center flex-shrink-0
                            transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                  <span [innerHTML]="info.icon" class="w-6 h-6 text-primary-500"></span>
                </div>
                <div>
                  <h3 class="font-heading font-bold text-primary-500 text-lg mb-1">{{ info.title }}</h3>
                  @for (line of info.lines; track line) {
                    <p class="text-gray-600">{{ line }}</p>
                  }
                </div>
              </div>
            }

            <!-- Social Links -->
            <div class="pt-6 border-t border-gray-100">
              <h3 class="font-heading font-bold text-primary-500 text-lg mb-4">Suivez-nous</h3>
              <div class="flex gap-3">
                @for (social of socialLinks; track social.name) {
                  <a [href]="social.url"
                     target="_blank"
                     rel="noopener noreferrer"
                     class="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600
                            transition-all duration-300 hover:bg-primary-500 hover:text-white hover:shadow-lg hover:-translate-y-1"
                     [attr.aria-label]="social.name">
                    <span class="text-xl" [innerHTML]="social.icon"></span>
                  </a>
                }
              </div>
            </div>
          </div>

          <!-- Map & Hours -->
          <div class="space-y-6">
            <!-- Google Maps Embed -->
            <div class="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.830594226996!2d-6.839722!3d34.021745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAxJzE4LjMiTiA2wrA1MCcyMy4wIlc!5e0!3m2!1sfr!2sma!4v1"
                class="w-full aspect-[16/9]"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Rabat Dental Center - Localisation">
              </iframe>
            </div>

            <!-- Working Hours -->
            <div class="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <h3 class="font-heading font-bold text-primary-500 text-xl mb-6 flex items-center gap-3">
                <svg class="w-6 h-6 text-accent-500" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                Horaires d'ouverture
              </h3>
              <div class="space-y-3">
                @for (hour of workingHours; track hour.day) {
                  <div class="flex items-center justify-between py-2 border-b border-gray-200 last:border-0"
                       [class.text-accent-500]="hour.isToday">
                    <span class="font-medium"
                          [class.text-primary-500]="!hour.isToday"
                          [class.text-accent-600]="hour.isToday">
                      {{ hour.day }}
                      @if (hour.isToday) {
                        <span class="text-xs bg-accent-100 text-accent-600 px-2 py-0.5 rounded-full ml-2">Aujourd'hui</span>
                      }
                    </span>
                    <span class="text-gray-600">{{ hour.hours }}</span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ContactComponent {
  contactInfo = [
    {
      icon: `<svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
      title: 'Téléphone',
      lines: ['+212 5 37 73 58 17'],
    },
    {
      icon: `<svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
      title: 'Adresse',
      lines: ['Appartement N° 12, Résidence Sakar', 'Rue Alexandrie, Immeuble 2', 'Rabat 10000, Maroc'],
    },
    {
      icon: `<svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
      title: 'Email',
      lines: ['contact@rabatdentalcenter.ma'],
    },
  ];

  socialLinks = [
    { name: 'Facebook', icon: `<svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`, url: '#' },
    { name: 'Instagram', icon: `<svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`, url: 'https://www.instagram.com/rabatdentalcenter/' },
    { name: 'WhatsApp', icon: `<svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`, url: '#' },
  ];

  workingHours = [
    { day: 'Lundi', hours: '09:00 - 19:00', isToday: true },
    { day: 'Mardi', hours: '09:00 - 19:00', isToday: false },
    { day: 'Mercredi', hours: '09:00 - 19:00', isToday: false },
    { day: 'Jeudi', hours: '09:00 - 16:00', isToday: false },
    { day: 'Vendredi', hours: '09:00 - 18:00', isToday: false },
    { day: 'Samedi', hours: '09:00 - 14:00', isToday: false },
    { day: 'Dimanche', hours: 'Fermé', isToday: false },
  ];
}
