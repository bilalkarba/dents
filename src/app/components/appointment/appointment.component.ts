import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section id="appointment" class="relative py-20 md:py-28 bg-gray-50 overflow-hidden">
      <!-- Background Decor -->
      <div class="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary-900 to-primary-800"></div>

      <div class="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-5xl mx-auto">
          <!-- Section Header -->
          <div class="text-center mb-12">
            <span class="text-accent-400 font-semibold text-sm uppercase tracking-widest">Rendez-vous</span>
            <h2 class="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-4 mt-3">
              Prenez rendez-vous
            </h2>
            <p class="text-lg text-white/70 max-w-2xl mx-auto">
              Notre équipe vous accueille du lundi au samedi pour prendre soin de votre sourire
            </p>
          </div>

          <!-- Form Card -->
          <div class="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <form (ngSubmit)="onSubmit()" #appointmentForm="ngForm" class="space-y-6">
              <div class="grid sm:grid-cols-2 gap-6">
                <!-- Name -->
                <div>
                  <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <input type="text"
                         id="name"
                         name="name"
                         [(ngModel)]="formData.name"
                         required
                         placeholder="Votre nom"
                         class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all duration-300 outline-none text-gray-700 placeholder-gray-400">
                </div>

                <!-- Phone -->
                <div>
                  <label for="phone" class="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input type="tel"
                         id="phone"
                         name="phone"
                         [(ngModel)]="formData.phone"
                         required
                         placeholder="+212 6 XX XX XX XX"
                         class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all duration-300 outline-none text-gray-700 placeholder-gray-400">
                </div>

                <!-- Email -->
                <div>
                  <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input type="email"
                         id="email"
                         name="email"
                         [(ngModel)]="formData.email"
                         placeholder="email@exemple.com"
                         class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all duration-300 outline-none text-gray-700 placeholder-gray-400">
                </div>

                <!-- Date -->
                <div>
                  <label for="date" class="block text-sm font-semibold text-gray-700 mb-2">
                    Date souhaitée *
                  </label>
                  <input type="date"
                         id="date"
                         name="date"
                         [(ngModel)]="formData.date"
                         required
                         [min]="minDate"
                         class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all duration-300 outline-none text-gray-700">
                </div>
              </div>

              <!-- Message -->
              <div>
                <label for="message" class="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea id="message"
                          name="message"
                          [(ngModel)]="formData.message"
                          rows="4"
                          placeholder="Décrivez brièvement le motif de votre visite..."
                          class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all duration-300 outline-none text-gray-700 placeholder-gray-400 resize-none">
                </textarea>
              </div>

              <!-- Submit Button -->
              <div class="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <button type="submit"
                        class="btn-accent w-full sm:w-auto text-lg px-10 py-4">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/>
                  </svg>
                  Envoyer la demande
                </button>
                <p class="text-sm text-gray-400">
                  * Champs obligatoires
                </p>
              </div>

              <!-- Success Message -->
              @if (submitted) {
                <div class="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 flex items-center gap-3 animate-slide-up">
                  <svg class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>Votre demande a été envoyée avec succès ! Nous vous contacterons dans les plus brefs délais.</span>
                </div>
              }
            </form>
          </div>

          <!-- Quick Info -->
          <div class="grid sm:grid-cols-3 gap-4 mt-8">
            @for (info of quickInfo; track info.icon) {
              <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <span class="text-2xl mb-2 block">{{ info.icon }}</span>
                <p class="text-white font-semibold">{{ info.label }}</p>
                <p class="text-white/60 text-sm">{{ info.value }}</p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `
})
export class AppointmentComponent {
  submitted = false;

  formData = {
    name: '',
    phone: '',
    email: '',
    date: '',
    message: '',
  };

  quickInfo = [
    { icon: '📞', label: 'Téléphone', value: '+212 5 37 73 58 17' },
    { icon: '⏰', label: 'Horaires', value: 'Lun-Sam: 9h-19h' },
    { icon: '📍', label: 'Adresse', value: 'Rue Alexandrie, Rabat' },
  ];

  get minDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  onSubmit() {
    this.submitted = true;
    this.formData = { name: '', phone: '', email: '', date: '', message: '' };

    // Scroll to top of form to show success message
    const form = document.getElementById('appointment');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
