import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { EnquiryService } from '../../../core/services/enquiry.service';

interface HeroSlide {
  id: number;
  image: string;
  badge: string;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  categoryFilter?: string;
  secondaryCtaText: string;
}

@Component({
  selector: 'app-hero-carousel',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="w-full max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8 2xl:px-10 pt-3 sm:pt-4 pb-1 select-none"
      (mouseenter)="pauseAutoPlay()"
      (mouseleave)="resumeAutoPlay()"
    >
      <div class="relative w-full overflow-hidden rounded-lg border border-[#E6E2DA] bg-[#1C1917] group shadow-xs">
        <!-- Compact Framed Slides Container (Pure Images Only) -->
        <div class="relative w-full h-[160px] sm:h-[220px] md:h-[260px] lg:h-[310px] xl:h-[350px] 2xl:h-[390px]">
          @for (slide of slides; track slide.id; let idx = $index) {
            <div
              class="absolute inset-0 transition-opacity duration-700 ease-in-out cursor-pointer"
              [class.opacity-100]="currentSlide() === idx"
              [class.opacity-0]="currentSlide() !== idx"
              [class.pointer-events-auto]="currentSlide() === idx"
              [class.pointer-events-none]="currentSlide() !== idx"
              tabindex="0"
              role="button"
              [attr.aria-label]="slide.headline"
              (click)="onSlidePrimaryClick(slide)"
              (keyup.enter)="onSlidePrimaryClick(slide)"
            >
              <img
                [src]="slide.image"
                [alt]="slide.headline"
                referrerpolicy="no-referrer"
                class="w-full h-full object-cover object-center"
                [attr.fetchpriority]="idx === 0 ? 'high' : 'auto'"
                [attr.loading]="idx === 0 ? 'eager' : 'lazy'"
              />
            </div>
          }
        </div>

        <!-- Subtle Previous / Next Arrows -->
        <button
          type="button"
          (click)="prevSlide()"
          class="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 bg-[#1C1917]/55 hover:bg-[#1C1917]/85 text-white rounded-full flex items-center justify-center transition-all sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer backdrop-blur-xs"
          aria-label="Previous slide"
        >
          <mat-icon class="text-lg">chevron_left</mat-icon>
        </button>

        <button
          type="button"
          (click)="nextSlide()"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 bg-[#1C1917]/55 hover:bg-[#1C1917]/85 text-white rounded-full flex items-center justify-center transition-all sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer backdrop-blur-xs"
          aria-label="Next slide"
        >
          <mat-icon class="text-lg">chevron_right</mat-icon>
        </button>

        <!-- Minimal Slide Indicators -->
        <div class="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 bg-[#1C1917]/40 backdrop-blur-xs px-2 py-1 rounded-full">
          @for (slide of slides; track slide.id; let idx = $index) {
            <button
              type="button"
              (click)="goToSlide(idx)"
              class="h-1.5 rounded-full transition-all cursor-pointer"
              [class.w-5]="currentSlide() === idx"
              [class.bg-white]="currentSlide() === idx"
              [class.w-1.5]="currentSlide() !== idx"
              [class.bg-white/45]="currentSlide() !== idx"
              [attr.aria-label]="'Go to slide ' + (idx + 1)"
            ></button>
          }
        </div>
      </div>
    </section>
  `
})
export class HeroCarouselComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  readonly enquiryService = inject(EnquiryService);

  readonly currentSlide = signal(0);
  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;

  readonly slides: HeroSlide[] = [
    {
      id: 1,
      image: '/assets/images/slider_ac_summer_fest_1796964816323.jpg',
      badge: 'Summer Cooling Dhamaka',
      headline: 'Beat the Indore Heat with 5-Star Inverter ACs',
      subheadline: 'Authorized Daikin, LG & Voltas Split ACs. Starting @ ₹33,990 with free copper installation in Indore.',
      primaryCtaText: 'Shop Air Conditioners',
      categoryFilter: 'air-conditioners',
      secondaryCtaText: 'WhatsApp Best Offer'
    },
    {
      id: 2,
      image: '/assets/images/slider_luxury_kitchen_appliances_1796964817071.jpg',
      badge: 'Kitchen Upgrade Fest',
      headline: 'Smart Frost-Free Fridges & Convection Ovens',
      subheadline: 'Samsung, Whirlpool & LG double-door refrigerators with up to ₹8,000 instant Indore exchange bonus.',
      primaryCtaText: 'Explore Refrigerators',
      categoryFilter: 'refrigerators',
      secondaryCtaText: 'Enquire In-Store'
    },
    {
      id: 3,
      image: '/assets/images/slider_smart_tv_home_theatre_1796964817272.jpg',
      badge: 'Home Cinema Fest',
      headline: 'Ultra 4K Google TVs from Sony & Samsung',
      subheadline: 'Breathtaking clarity from 32" to 75" with 0% EMI options and free Indore doorstep wall installation.',
      primaryCtaText: 'View Smart TVs',
      categoryFilter: 'led-tvs',
      secondaryCtaText: 'WhatsApp Enquiry'
    },
    {
      id: 4,
      image: '/assets/images/store_front_showroom_1796963729891.jpg',
      badge: '170 Jawahar Marg, Indore',
      headline: 'Visit Indore\'s Premier Electronics Showroom',
      subheadline: 'Over 25 years of trust. Get live product demos, expert brand advice, and guaranteed lowest prices in MP.',
      primaryCtaText: 'Get Directions',
      categoryFilter: 'contact',
      secondaryCtaText: 'Chat on WhatsApp'
    }
  ];

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.pauseAutoPlay();
  }

  startAutoPlay() {
    this.autoPlayTimer = setInterval(() => {
      this.nextSlide();
    }, 5500);
  }

  pauseAutoPlay() {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  resumeAutoPlay() {
    if (!this.autoPlayTimer) {
      this.startAutoPlay();
    }
  }

  nextSlide() {
    this.currentSlide.update((curr) => (curr + 1) % this.slides.length);
  }

  prevSlide() {
    this.currentSlide.update((curr) => (curr - 1 + this.slides.length) % this.slides.length);
  }

  goToSlide(index: number) {
    this.currentSlide.set(index);
  }

  onSlidePrimaryClick(slide: HeroSlide) {
    if (slide.categoryFilter === 'contact') {
      this.router.navigate(['/contact']);
    } else if (slide.categoryFilter) {
      this.router.navigate(['/catalogue'], {
        queryParams: { category: slide.categoryFilter }
      });
    } else {
      this.router.navigate(['/catalogue']);
    }
  }
}
