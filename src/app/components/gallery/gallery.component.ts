import { Component, ElementRef, ViewChild } from '@angular/core';

interface GalleryItem {
  title: string;
  category: string;
  image: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  template: `
    <section id="gallery" class="relative py-20 md:py-28 bg-white overflow-hidden">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <span class="text-accent-500 font-semibold text-sm uppercase tracking-widest">Galerie</span>
          <h2 class="section-title mt-3">Notre clinique en images</h2>
          <p class="section-subtitle">Découvrez notre cabinet et nos installations modernes</p>
        </div>

        <!-- Filter Tags -->
        <div class="flex flex-wrap justify-center gap-3 mb-12">
          <button (click)="activeFilter = 'all'"
                  class="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
                  [class.bg-primary-500]="activeFilter === 'all'"
                  [class.text-white]="activeFilter === 'all'"
                  [class.bg-gray-100]="activeFilter !== 'all'"
                  [class.text-gray-600]="activeFilter !== 'all'"
                  [class.hover:bg-gray-200]="activeFilter !== 'all'">
            Tout
          </button>
          @for (category of categories; track category) {
            <button (click)="activeFilter = category"
                    class="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 capitalize"
                    [class.bg-primary-500]="activeFilter === category"
                    [class.text-white]="activeFilter === category"
                    [class.bg-gray-100]="activeFilter !== category"
                    [class.text-gray-600]="activeFilter !== category"
                    [class.hover:bg-gray-200]="activeFilter !== category">
              {{ category }}
            </button>
          }
        </div>

        <!-- Gallery Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          @for (item of filteredItems; track item.title; let i = $index) {
            <div class="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer aspect-[4/3]"
                 [class.lg:col-span-2]="i === 0"
                 [class.lg:row-span-2]="i === 3"
                 (click)="openLightbox(item)">
              <!-- Image -->
              <img [src]="'assets/' + item.image"
                   [alt]="item.title"
                   class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                   loading="lazy" />

              <!-- Overlay Gradient -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent
                          opacity-60 group-hover:opacity-80 transition-opacity duration-500">
              </div>

              <!-- Content -->
              <div class="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                <span class="inline-block text-xs font-medium text-accent-400 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-2">
                  {{ item.category }}
                </span>
                <h3 class="text-white font-heading font-bold text-lg lg:text-xl">{{ item.title }}</h3>
              </div>

              <!-- Zoom Icon -->
              <div class="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center
                          opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Lightbox Modal -->
      @if (lightboxItem) {
        <div #lightboxRef class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
             (click)="closeLightbox()"
             (keydown)="onKeydown($event)"
             tabindex="-1">
          <!-- Backdrop -->
          <div class="absolute inset-0 bg-black/90 backdrop-blur-sm"></div>

          <!-- Close Button -->
          <button class="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full
                         flex items-center justify-center transition-all duration-300 group"
                  (click)="closeLightbox(); $event.stopPropagation()">
            <svg class="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Navigation Arrows -->
          @if (canNavigate) {
            <button class="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full
                           flex items-center justify-center transition-all duration-300 hover:scale-110"
                    (click)="navigateLightbox(-1); $event.stopPropagation()">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button class="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full
                           flex items-center justify-center transition-all duration-300 hover:scale-110"
                    (click)="navigateLightbox(1); $event.stopPropagation()">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          }

          <!-- Image Container -->
          <div class="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center"
               (click)="$event.stopPropagation()">
            <img [src]="'assets/' + lightboxItem.image"
                 [alt]="lightboxItem.title"
                 class="max-w-full max-h-full object-contain rounded-2xl shadow-2xl animate-fadeIn" />

            <!-- Image Caption -->
            <div class="absolute bottom-0 left-0 right-0 p-6 text-center">
              <h3 class="text-white font-heading font-bold text-xl mb-1">{{ lightboxItem.title }}</h3>
              <span class="inline-block text-sm text-accent-400 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full">
                {{ lightboxItem.category }}
              </span>
            </div>
          </div>
        </div>
      }
    </section>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fadeIn {
      animation: fadeIn 0.3s ease-out;
    }
  `]
})
export class GalleryComponent {
  activeFilter: string = 'all';

  categories = ['cabinet', 'traitements', 'équipement'];

  galleryItems: GalleryItem[] = [
    { title: "Hall d'accueil", category: 'cabinet', image: 'gallery-reception.jpg' },
    { title: 'Salle de soins', category: 'cabinet', image: 'gallery-treatment2.jpg' },
    { title: "Salle d'attente", category: 'cabinet', image: 'gallery-waiting.jpg' },
    { title: 'Équipement 3D', category: 'équipement', image: 'gallery-xray.jpg' },
    { title: 'Blanchiment', category: 'traitements', image: 'gallery-smile.jpg' },
    { title: 'Stérilisation', category: 'équipement', image: 'gallery-instruments.jpg' },
    { title: 'Radiographie', category: 'équipement', image: 'clinic-1.jpg' },
    { title: 'Orthodontie', category: 'traitements', image: 'gallery-ortho.jpg' },
  ];

  @ViewChild('lightboxRef') lightboxElement!: ElementRef;

  lightboxItem: GalleryItem | null = null;

  get filteredItems(): GalleryItem[] {
    if (this.activeFilter === 'all') return this.galleryItems;
    return this.galleryItems.filter(item => item.category === this.activeFilter);
  }

  get canNavigate(): boolean {
    return this.filteredItems.length > 1;
  }

  openLightbox(item: GalleryItem): void {
    this.lightboxItem = item;
    document.body.classList.add('overflow-hidden');
    setTimeout(() => {
      this.lightboxElement?.nativeElement?.focus();
    });
  }

  closeLightbox(): void {
    this.lightboxItem = null;
    document.body.classList.remove('overflow-hidden');
  }

  navigateLightbox(direction: number): void {
    if (!this.lightboxItem) return;
    const items = this.filteredItems;
    const currentIndex = items.findIndex(i => i.title === this.lightboxItem!.title);
    const newIndex = (currentIndex + direction + items.length) % items.length;
    this.lightboxItem = items[newIndex];
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.lightboxItem) return;
    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      this.navigateLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      this.navigateLightbox(1);
    }
  }
}
