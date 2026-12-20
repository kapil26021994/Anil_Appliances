import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, PLATFORM_ID, inject, signal, viewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

interface GoogleReviewItem {
  id: string;
  author: string;
  initials: string;
  avatarBg: string;
  topAccent: string;
  meta: string;
  timeAgo: string;
  rating: number;
  productMention: string;
  comment: string;
  ownerReply?: string;
}

const GOOGLE_PLACE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'anmol-chandani',
    author: 'Anmol Chandani',
    initials: 'AC',
    avatarBg: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
    topAccent: 'from-[#B91C1C] via-[#DC2626] to-[#F59E0B]',
    meta: '1 review',
    timeAgo: '3 months ago',
    rating: 5,
    productMention: '3 Electronics Items',
    comment: 'Best outlet for all electronics items — good quality, excellent performance, and worth the money. We purchased 3 electronic items and they gave us a lower price compared to other shops. Highly recommend!',
  },
  {
    id: 'rahul-shandilya',
    author: 'Rahul Shandilya',
    initials: 'RS',
    avatarBg: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    topAccent: 'from-[#1D4ED8] via-[#2563EB] to-[#38BDF8]',
    meta: '1 review',
    timeAgo: '3 months ago',
    rating: 5,
    productMention: 'After-Sales Support',
    comment: 'Awesome after sales services and very good customer support, very much influenced with the way they deal with customers.',
    ownerReply: 'For us, our relationship with a customer truly begins after the sale. Looking forward to serving you again!'
  },
  {
    id: 'yash-mahajan',
    author: 'Yash Mahajan',
    initials: 'YM',
    avatarBg: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    topAccent: 'from-[#047857] via-[#10B981] to-[#F59E0B]',
    meta: 'Local Guide · 3 reviews',
    timeAgo: '20-yr customer',
    rating: 5,
    productMention: 'Complete Home Appliances',
    comment: 'One place solution for all electronic needs. Provides quality products with excellent after-sales service, multiple payment options, and helpful staff. My No.1 choice for the past 20 years.',
  },
  {
    id: 'hina-khan',
    author: 'Hina Khan',
    initials: 'HK',
    avatarBg: 'bg-[#FDF2F8] text-[#9D174D] border-[#FBCFE8]',
    topAccent: 'from-[#9D174D] via-[#DB2777] to-[#F59E0B]',
    meta: '1 review',
    timeAgo: '6 days ago',
    rating: 5,
    productMention: 'Washing Machine · Wedding Offer',
    comment: 'Crown ki washing machine hme wedding season me ₹4,600 off me mili hai 👍',
    ownerReply: 'Wedding Season Offer mein ₹4,600 ki bachat ka pura fayda mila — Anil Appliances par phir se padharein!'
  },
  {
    id: 'jinendra-jain',
    author: 'Jinendra Jain',
    initials: 'JJ',
    avatarBg: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]',
    topAccent: 'from-[#C2410C] via-[#EA580C] to-[#FBBF24]',
    meta: '3 reviews',
    timeAgo: '2 months ago',
    rating: 5,
    productMention: 'Showroom Variety',
    comment: 'Good staff behaviour with huge variety of products with best quality.',
    ownerReply: 'We are so glad you liked our staff behaviour and wide product range!'
  },
  {
    id: 'pratik-sahu',
    author: 'Pratik Sahu',
    initials: 'PS',
    avatarBg: 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
    topAccent: 'from-[#4338CA] via-[#6366F1] to-[#F59E0B]',
    meta: '1 review',
    timeAgo: '4 days ago',
    rating: 5,
    productMention: 'Whirlpool Fridge + Free Iron',
    comment: 'Whirlpool fridge pr mujhe ₹5,590 ka discount mila offer me aur Philips ki press free mili.',
    ownerReply: 'Wedding Season Offer ke tahat Whirlpool Fridge discount aur free Philips press ke liye shukriya!'
  },
  {
    id: 'ram-soni',
    author: 'Ram Soni',
    initials: 'RS',
    avatarBg: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]',
    topAccent: 'from-[#0F766E] via-[#14B8A6] to-[#3B82F6]',
    meta: '6 reviews',
    timeAgo: 'Verified Buyer',
    rating: 5,
    productMention: 'Blue Star 1.5 Ton AC',
    comment: 'Purchased 1.5 ton Blue Star AC at a reasonable price compared to other shops in Indore. Owner is very cooperative. If you are looking for genuine and reasonable pricing, JSK Sales is right for you.',
  },
  {
    id: 'yogesh-tanawade',
    author: 'Yogesh Tanawade',
    initials: 'YT',
    avatarBg: 'bg-[#FAF5FF] text-[#7E22CE] border-[#E9D5FF]',
    topAccent: 'from-[#7E22CE] via-[#9333EA] to-[#F59E0B]',
    meta: 'Local Guide · 25 reviews',
    timeAgo: 'Verified Buyer',
    rating: 5,
    productMention: 'Fast Indore Delivery',
    comment: 'Best shop to buy electronics products. They provide genuine and authentic branded products with fast delivery. Very reasonable rates and helpful staff.',
  },
  {
    id: 'lokesh-verma',
    author: 'Lokesh Verma',
    initials: 'LV',
    avatarBg: 'bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]',
    topAccent: 'from-[#1E40AF] via-[#2563EB] to-[#10B981]',
    meta: '7 reviews · 1 photo',
    timeAgo: '2 months ago',
    rating: 5,
    productMention: 'Samsung Refrigerator',
    comment: 'It was a fantastic shopping experience with Anil Appliances - JSK Sales.',
    ownerReply: 'We are so glad you liked the Samsung Refrigerator you purchased from us!'
  },
  {
    id: 'maruf-mohammed',
    author: 'Maruf Mohammed',
    initials: 'MM',
    avatarBg: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    topAccent: 'from-[#047857] via-[#059669] to-[#F59E0B]',
    meta: '1 review',
    timeAgo: '5 days ago',
    rating: 5,
    productMention: 'Kitchen & Gas Stoves',
    comment: 'Gas stove bahut acche discount par mila hai. Bahut sare models hai yaha par. Free me knife set aur lighter bhi diya hai.',
  },
  {
    id: 'richa-neema',
    author: 'Richa Neema',
    initials: 'RN',
    avatarBg: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
    topAccent: 'from-[#B45309] via-[#D97706] to-[#FBBF24]',
    meta: '8 reviews',
    timeAgo: 'Verified Buyer',
    rating: 5,
    productMention: 'Easy 0% EMI Shopping',
    comment: 'An excellent store for all electronic equipment. Purchased mobiles, AC, TV, cooler — everything they sell is available on easily paid EMIs.',
  },
  {
    id: 'dr-ajay-soni',
    author: 'Dr. Ajay Soni',
    initials: 'AS',
    avatarBg: 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1]',
    topAccent: 'from-[#1C1917] via-[#57534E] to-[#B91C1C]',
    meta: '2 reviews',
    timeAgo: '3 months ago',
    rating: 5,
    productMention: 'Showroom Experience',
    comment: 'Good products and budget friendly, also very good behaviour.',
  }
];

@Component({
  selector: 'app-google-reviews',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="bg-white rounded-xl border border-[#E6E2DA] overflow-hidden shadow-xs"
      (mouseenter)="pauseAutoScroll()"
      (mouseleave)="resumeAutoScroll()"
      (touchstart)="pauseAutoScroll()"
    >
      <!-- Top Google Rating Summary Header -->
      <div class="px-3.5 py-4 sm:px-6 sm:py-5 bg-gradient-to-r from-[#FAF9F7] via-white to-[#FAF9F7] border-b border-[#E6E2DA] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-3.5 sm:gap-4">
          <!-- Executive Dark-Gold Google Rating Badge -->
          <div class="flex items-center gap-3 bg-[#1C1917] text-white border border-[#292524] rounded-xl px-4 py-2.5 shadow-sm">
            <div class="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-2xs">
              <svg class="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
              </svg>
            </div>

            <div class="flex items-center gap-2.5">
              <span class="font-display text-2xl sm:text-[28px] font-bold text-white leading-none tabular-nums">
                {{ overallRating }}
              </span>
              <div class="leading-tight">
                <div class="flex items-center gap-0.5 text-[#FBBF24]" aria-label="4.9 out of 5 stars">
                  @for (s of stars; track s) {
                    <mat-icon class="text-sm">star</mat-icon>
                  }
                </div>
                <p class="text-[11px] font-medium text-[#FDE68A] tabular-nums mt-0.5">
                  {{ totalReviewsCount }} Google Reviews
                </p>
              </div>
            </div>
          </div>

          <!-- Editorial Context Copy -->
          <div>
            <h2 class="font-display text-base sm:text-lg font-bold text-[#1C1917] tracking-tight leading-snug">
              Verified Customer Stories
            </h2>
            <p class="text-xs text-[#78716C] mt-0.5">
              Anil Appliances – JSK Sales, 170 Jawahar Marg · Real buyer feedback &amp; service ratings
            </p>
          </div>
        </div>

        <!-- Slider Navigation + View on Google -->
        <div class="flex items-center justify-between lg:justify-end gap-2 shrink-0">
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              (click)="scrollByCards(-1)"
              class="w-9 h-9 rounded-lg border border-[#D6D3CD] bg-white hover:bg-[#1C1917] hover:text-white hover:border-[#1C1917] text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              aria-label="Previous customer reviews"
            >
              <mat-icon class="text-lg">chevron_left</mat-icon>
            </button>
            <button
              type="button"
              (click)="scrollByCards(1)"
              class="w-9 h-9 rounded-lg border border-[#D6D3CD] bg-white hover:bg-[#1C1917] hover:text-white hover:border-[#1C1917] text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              aria-label="Next customer reviews"
            >
              <mat-icon class="text-lg">chevron_right</mat-icon>
            </button>
          </div>

          <a
            [href]="googleReviewsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-xs px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shadow-2xs"
          >
            <span>View on Google</span>
            <mat-icon class="text-sm">open_in_new</mat-icon>
          </a>
        </div>
      </div>

      <!-- Horizontal Snap-Scroll Reviews Slider -->
      <div class="relative p-3.5 sm:p-5 bg-[#F7F6F2]/55">
        <div
          #sliderTrack
          class="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth py-1"
        >
          @for (review of reviews; track review.id) {
            <article class="w-[84vw] sm:w-[350px] lg:w-[380px] shrink-0 snap-start bg-gradient-to-b from-white via-white to-[#FAF8F4] border border-[#E6E2DA] hover:border-[#C7C1B5] rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between transition-all duration-300 group">
              <!-- Signature Colored Top Ribbon -->
              <div class="h-1.5 w-full bg-gradient-to-r {{ review.topAccent }}"></div>

              <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                <div class="space-y-3">
                  <!-- Reviewer Header -->
                  <div class="flex items-start justify-between gap-2.5">
                    <div class="flex items-center gap-3 min-w-0">
                      <div class="relative shrink-0">
                        <div class="w-10 h-10 rounded-full border ring-2 ring-[#FDE68A]/70 ring-offset-2 ring-offset-white flex items-center justify-center font-display text-xs font-bold shadow-2xs {{ review.avatarBg }}">
                          {{ review.initials }}
                        </div>
                        <span class="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-white flex items-center justify-center shadow-2xs">
                          <mat-icon class="text-[12px] text-[#15803D]">verified</mat-icon>
                        </span>
                      </div>

                      <div class="min-w-0">
                        <h3 class="font-display text-sm font-bold text-[#1C1917] truncate group-hover:text-[#B91C1C] transition-colors">
                          {{ review.author }}
                        </h3>
                        <p class="text-[11px] text-[#78716C] truncate">
                          {{ review.meta }} · {{ review.timeAgo }}
                        </p>
                      </div>
                    </div>

                    <!-- Framed Google G Mark -->
                    <div class="w-7 h-7 rounded-lg bg-[#FAF9F7] border border-[#EFECE6] flex items-center justify-center shrink-0">
                      <svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
                        <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
                      </svg>
                    </div>
                  </div>

                  <!-- Star Rating Strip + Purchase Context -->
                  <div class="flex items-center justify-between gap-2 pb-2 border-b border-[#EFECE6]">
                    <div class="flex items-center gap-1.5">
                      <div class="flex items-center gap-0.5 text-[#F59E0B]" [attr.aria-label]="review.rating + ' out of 5 stars'">
                        @for (s of stars; track s) {
                          <mat-icon class="text-sm">star</mat-icon>
                        }
                      </div>
                      <span class="font-mono text-[11px] font-bold text-[#1C1917] tabular-nums">5.0</span>
                    </div>
                    <span class="text-[11px] font-medium text-[#57534E] truncate">
                      {{ review.productMention }}
                    </span>
                  </div>

                  <!-- Editorial Quote Feedback Copy -->
                  <div class="relative pt-0.5">
                    <span class="font-display text-3xl leading-none text-[#E5DFD3] select-none float-left mr-1.5 -mt-1" aria-hidden="true">“</span>
                    <p class="text-[13px] sm:text-sm text-[#292524] leading-relaxed">
                      {{ review.comment }}
                    </p>
                  </div>
                </div>

                <!-- Polished Store Response / Verified Footer -->
                @if (review.ownerReply) {
                  <div class="bg-[#F5F2EB] rounded-lg px-3 py-2.5 border border-[#E6E0D4] text-[11px] text-[#44403C] leading-relaxed flex items-start gap-2">
                    <mat-icon class="text-sm text-[#B91C1C] shrink-0 mt-0.5">storefront</mat-icon>
                    <p>
                      <span class="font-semibold text-[#1C1917]">Anil Appliances Reply:</span>
                      {{ review.ownerReply }}
                    </p>
                  </div>
                } @else {
                  <div class="pt-2.5 border-t border-[#EFECE6] flex items-center justify-between text-[11px]">
                    <span class="inline-flex items-center gap-1 font-medium text-[#15803D]">
                      <mat-icon class="text-xs">verified</mat-icon>
                      <span>Verified Google Review</span>
                    </span>
                    <span class="text-[#78716C] font-mono">Indore</span>
                  </div>
                }
              </div>
            </article>
          }
        </div>

        <!-- Subtle Slider Hint Bar -->
        <div class="mt-3 pt-2.5 border-t border-[#E6E2DA] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78716C]">
          <span>Swipe or use arrows to explore buyer stories · Quality Products · Best Rates · After-Sales Service</span>
          <span class="font-mono font-medium text-[#44403C] tabular-nums shrink-0">
            {{ isAutoPaused() ? 'Auto-slide paused' : 'Auto-sliding · Hover to read' }}
          </span>
        </div>
      </div>
    </section>
  `
})
export class GoogleReviewsComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly sliderTrack = viewChild<ElementRef<HTMLElement>>('sliderTrack');

  readonly reviews = GOOGLE_PLACE_REVIEWS;
  readonly stars = [1, 2, 3, 4, 5];
  readonly overallRating = '4.9';
  readonly totalReviewsCount = '204';
  readonly googleReviewsUrl = 'https://www.google.com/maps/place/?q=place_id:ChIJ-7p_vqb9YjkRA82IVwBo8Bk';

  readonly isAutoPaused = signal(false);
  private autoTimer: ReturnType<typeof setInterval> | null = null;

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.startAutoScroll();
  }

  ngOnDestroy() {
    this.stopAutoScroll();
  }

  scrollByCards(direction: -1 | 1) {
    const el = this.sliderTrack()?.nativeElement;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 380);
    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 16) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && el.scrollLeft <= 16) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  }

  pauseAutoScroll() {
    this.isAutoPaused.set(true);
    this.stopAutoScroll();
  }

  resumeAutoScroll() {
    this.isAutoPaused.set(false);
    this.startAutoScroll();
  }

  private startAutoScroll() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.stopAutoScroll();
    this.autoTimer = setInterval(() => {
      if (!this.isAutoPaused()) {
        this.scrollByCards(1);
      }
    }, 4500);
  }

  private stopAutoScroll() {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }
}
