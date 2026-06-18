import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="hero" class="relative min-h-screen flex items-center overflow-hidden">
      <!-- Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700">
        <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00em0wLTMwVjBoLTJ2NGgtNHYyaDR2NGgyVjZoNFY0aC00ek02IDM0di00SDR2NEgwdjJoNHY0aDJ2LTRoNHYtMkg2ek02IDRWMEg0djRIMHYyaDR2NGgyVjZoNFY0SDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20 bg-repeat"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-primary-900/30"></div>
      </div>

      <!-- Decorative Elements -->
      <div class="absolute top-20 left-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-medical-blue-400/10 rounded-full blur-3xl animate-float" style="animation-delay: 2s"></div>

      <!-- Content -->
      <div class="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div class="max-w-4xl">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8 animate-fade-in">
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span class="text-white/90 text-sm font-medium">Clinique dentaire de confiance à Rabat</span>
          </div>

          <!-- Title -->
          <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6 animate-slide-up">
            Votre sourire
            <br>
            <span class="text-gradient bg-gradient-to-r from-accent-300 to-accent-500">mérite l'excellence</span>
          </h1>

          <!-- Subtitle -->
          <p class="text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mb-10 animate-slide-up" style="animation-delay: 0.2s">
            Soins dentaires de haute qualité à Rabat. Expertise, technologie moderne et
            accompagnement personnalisé pour votre santé bucco-dentaire.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-wrap gap-4 animate-slide-up" style="animation-delay: 0.4s">
            <a href="#appointment" class="btn-accent text-lg px-10 py-4 shadow-2xl shadow-accent-500/30">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/>
              </svg>
              Prendre Rendez-vous
            </a>
            <a href="#contact" class="btn-secondary bg-white/50 border-white/30 text-white hover:bg-white/10">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
              </svg>
              Nous Contacter
            </a>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 sm:gap-10 mt-16 pt-12 border-t border-white/10 animate-fade-in" style="animation-delay: 0.6s">
            @for (stat of stats; track stat.label) {
              <div class="text-center sm:text-left">
                <div class="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white mb-1">{{ stat.value }}</div>
                <div class="text-sm text-white/60">{{ stat.label }}</div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/>
        </svg>
      </div>
    </section>
  `
})
export class HeroComponent {
  stats = [
    { value: '15+', label: "Années d'expérience" },
    { value: '5000+', label: 'Patients satisfaits' },
    { value: '4.9/5', label: 'Avis Google' },
  ];
}
