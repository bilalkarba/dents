import { Component, signal } from '@angular/core';

interface Review {
  name: string;
  rating: number;
  date: string;
  text: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  template: `
    <section id="testimonials" class="relative py-20 md:py-28 bg-gray-50 overflow-hidden">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <span class="text-accent-500 font-semibold text-sm uppercase tracking-widest">Témoignages</span>
          <h2 class="section-title mt-3">Ce que disent nos patients</h2>
          <p class="section-subtitle">La satisfaction de nos patients est notre plus belle récompense</p>
        </div>

        <!-- Carousel -->
        <div class="relative max-w-5xl mx-auto">
          <!-- Review Cards -->
          <div class="grid md:grid-cols-2 gap-6 lg:gap-8">
            @for (review of visibleReviews; track review.name; let i = $index) {
              <div class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 card-hover"
                   style="animation: slideUp 0.5s ease-out {{ i * 0.1 }}s both;">
                <!-- Stars -->
                <div class="flex gap-1 mb-4">
                  @for (star of [1,2,3,4,5]; track star) {
                    <svg class="w-5 h-5" [class.text-yellow-400]="star <= review.rating" [class.text-gray-200]="star > review.rating"
                         fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  }
                </div>

                <!-- Review Text -->
                <p class="text-gray-600 leading-relaxed mb-6 italic">"{{ review.text }}"</p>

                <!-- Author -->
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                    <span class="text-primary-500 font-bold text-lg">{{ review.name.charAt(0) }}</span>
                  </div>
                  <div>
                    <h4 class="font-semibold text-primary-500">{{ review.name }}</h4>
                    <p class="text-sm text-gray-400">{{ review.date }}</p>
                  </div>
                  <!-- Google Icon -->
                  <div class="ml-auto">
                    <svg class="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a5.945 5.945 0 01-5.542-3.972 5.945 5.945 0 010-4.634 5.945 5.945 0 015.542-3.973c1.473 0 2.804.528 3.854 1.392l2.89-2.89A9.983 9.983 0 0012.545 2C7.02 2 2.543 6.477 2.543 12s4.477 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z"/>
                    </svg>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Navigation Dots -->
          <div class="flex items-center justify-center gap-3 mt-10">
            @for (page of [].constructor(totalPages); track page; let i = $index) {
              <button (click)="goToPage(i)"
                      class="w-2.5 h-2.5 rounded-full transition-all duration-300"
                      [class.bg-primary-500]="currentPage() === i"
                      [class.w-8]="currentPage() === i"
                      [class.bg-gray-300]="currentPage() !== i"
                      [attr.aria-label]="'Page ' + (i + 1)">
              </button>
            }
          </div>

          <!-- Navigation Buttons -->
          <div class="flex justify-center gap-4 mt-6">
            <button (click)="prevPage()"
                    class="p-3 rounded-xl bg-white shadow-md border border-gray-100 hover:bg-gray-50 transition-all duration-300 hover:-translate-x-1"
                    aria-label="Précédent">
              <svg class="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/>
              </svg>
            </button>
            <button (click)="nextPage()"
                    class="p-3 rounded-xl bg-white shadow-md border border-gray-100 hover:bg-gray-50 transition-all duration-300 hover:translate-x-1"
                    aria-label="Suivant">
              <svg class="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `
})
export class TestimonialsComponent {
  currentPage = signal(0);
  reviewsPerPage = 2;

  allReviews: Review[] = [
    {
      name: 'Fatima Zohra',
      rating: 5,
      date: 'Il y a 2 semaines',
      text: 'Excellent suivi du Dr. Korati et son équipe. Je suis venue pour un implant dentaire et tout s\'est déroulé sans aucune douleur. Le cabinet est moderne et l\'accueil très chaleureux. Je recommande vivement!',
    },
    {
      name: 'Mohammed Benali',
      rating: 5,
      date: 'Il y a 1 mois',
      text: 'Un grand merci au Dr. Korati pour son professionnalisme. Mon traitement orthodontique avec aligneurs transparents a donné des résultats exceptionnels. L\'équipe est très à l\'écoute et patiente.',
    },
    {
      name: 'Amina Toumi',
      rating: 5,
      date: 'Il y a 3 semaines',
      text: 'Je suis ravie de mon blanchiment dentaire! Résultats visibles dès la première séance. Le Dr. Korati a pris le temps de tout m\'expliquer et les conseils post-traitement étaient très utiles. Cabinet hautement recommandé.',
    },
    {
      name: 'Youssef El Idrissi',
      rating: 4,
      date: 'Il y a 2 mois',
      text: 'Très bonne expérience pour une urgence dentaire un samedi. L\'équipe a été réactive et m\'a reçu rapidement. Le Dr. Korati est compétent et rassurant. Le seul bémol est le temps d\'attente un peu long parfois.',
    },
    {
      name: 'Sara El Amrani',
      rating: 5,
      date: 'Il y a 1 mois',
      text: 'Le cabinet est magnifique, très moderne et propre. Le Dr. Korati a une main très douce, je n\'ai presque rien senti pour mes deux caries. L\'assistante dentaire était également très attentionnée. 5 étoiles!',
    },
    {
      name: 'Omar Hassani',
      rating: 5,
      date: 'Il y a 2 semaines',
      text: 'Je suis suivi par le Dr. Korati depuis plus de 5 ans. Toujours un service de qualité, des conseils pertinents et une approche humaine. Un des meilleurs dentistes de Rabat, sans aucun doute.',
    },
  ];

  get totalPages(): number {
    return Math.ceil(this.allReviews.length / this.reviewsPerPage);
  }

  get visibleReviews(): Review[] {
    const start = this.currentPage() * this.reviewsPerPage;
    return this.allReviews.slice(start, start + this.reviewsPerPage);
  }

  goToPage(index: number) {
    this.currentPage.set(index);
  }

  nextPage() {
    const next = this.currentPage() + 1;
    if (next < this.totalPages) {
      this.currentPage.set(next);
    } else {
      this.currentPage.set(0);
    }
  }

  prevPage() {
    const prev = this.currentPage() - 1;
    if (prev >= 0) {
      this.currentPage.set(prev);
    } else {
      this.currentPage.set(this.totalPages - 1);
    }
  }
}
