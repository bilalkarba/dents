import { Component } from '@angular/core';

@Component({
  selector: 'app-about-doctor',
  standalone: true,
  template: `
    <section id="about" class="relative py-20 md:py-28 bg-gradient-to-b from-white to-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <span class="text-accent-500 font-semibold text-sm uppercase tracking-widest">À Propos</span>
          <h2 class="section-title mt-3">Votre dentiste à Rabat</h2>
          <p class="section-subtitle">Découvrez le professionnel qui prendra soin de votre sourire</p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <!-- Photo Card -->
          <div class="relative group">
            <div class="relative rounded-3xl overflow-hidden shadow-2xl">
              <!-- Placeholder Photo -->
              <div class="aspect-[4/5] bg-gradient-to-br from-primary-100 to-medical-blue-50 flex items-center justify-center">
                <div class="text-center p-12">
                  <div class="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                    <svg class="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/>
                    </svg>
                  </div>
                  <h3 class="text-2xl font-heading font-bold text-primary-500">Dr. Wassim Korati</h3>
                  <p class="text-accent-500 font-medium mt-2">Chirurgien-Dentiste</p>
                  <div class="flex items-center justify-center gap-1 mt-4">
                    @for (star of [1,2,3,4,5]; track star) {
                      <svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    }
                  </div>
                </div>
              </div>
              <!-- Decorative Badge -->
              <div class="absolute -bottom-4 -right-4 bg-accent-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                <p class="font-bold text-lg">15+ ans</p>
                <p class="text-sm text-white/90">d'expérience</p>
              </div>
            </div>
          </div>

          <!-- Doctor Info -->
          <div class="space-y-6">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-50 text-accent-600 rounded-full text-sm font-medium">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"/>
              </svg>
              Excellence & Confiance
            </div>

            <h3 class="text-3xl md:text-4xl font-heading font-bold text-primary-500 leading-tight">
              Un professionnel dédié à votre santé dentaire
            </h3>

            <div class="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Le <strong>Dr. Wassim Korati</strong> est un chirurgien-dentiste passionné, exerçant à Rabat
                depuis plus de 15 ans. Diplômé de la Faculté de Médecine Dentaire de Rabat, il a suivi
                de nombreuses formations continues en France et en Belgique pour rester à la pointe des
                techniques dentaires modernes.
              </p>
              <p>
                Sa philosophie : allier expertise technique et approche humaine pour offrir à chaque
                patient des soins personnalisés dans un cadre serein et rassurant. Le Dr. Korati est
                membre de l'Ordre National des Médecins Dentistes du Maroc.
              </p>
            </div>

            <!-- Expertise List -->
            <div class="grid grid-cols-2 gap-4 pt-4">
              @for (item of expertise; track item) {
                <div class="flex items-start gap-3">
                  <div class="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg class="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/>
                    </svg>
                  </div>
                  <span class="text-sm text-gray-700">{{ item }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutDoctorComponent {
  expertise = [
    'Chirurgie implantaire',
    'Orthodontie adulte & enfant',
    'Esthétique dentaire',
    'Soins conservateurs',
    'Parodontologie',
    'Prothèses & couronnes',
  ];
}
