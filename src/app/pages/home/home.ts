import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CategoryCardComponent } from '../../shared/components/category-card/category-card';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';
import { BrandVideosComponent } from '../../shared/components/brand-videos/brand-videos';
import { GoogleReviewsComponent } from '../../shared/components/google-reviews/google-reviews';
import { StoreLocationComponent } from '../../shared/components/store-location/store-location';
import { ProductService } from '../../core/services/product.service';
import { EnquiryService } from '../../core/services/enquiry.service';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    MatIconModule,
    CategoryCardComponent,
    ProductCardComponent,
    BrandVideosComponent,
    GoogleReviewsComponent,
    StoreLocationComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pt-3.5 sm:pt-5 pb-10 sm:pb-12">
      <div class="w-full max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8 2xl:px-10 space-y-5 sm:space-y-7">
        
        <!-- 1. Shop by Category (Immediate Above-the-Fold Entry) -->
        <section class="bg-white p-3.5 sm:p-5 rounded-lg border border-[#E6E2DA]">
          <div class="flex items-end justify-between gap-3 mb-4 pb-3 border-b border-[#EFECE6]">
            <div>
              <h1 class="font-display text-base sm:text-xl font-bold text-[#1C1917] tracking-tight">
                Shop by Category
              </h1>
              <p class="text-xs text-[#78716C] mt-0.5">
                800+ authorized home appliances backed by full brand warranty
              </p>
            </div>
            
            <a
              routerLink="/catalogue"
              class="text-xs font-semibold text-[#B91C1C] hover:text-[#991B1B] inline-flex items-center gap-0.5 shrink-0 transition-colors"
            >
              <span>View All</span>
              <mat-icon class="text-sm">chevron_right</mat-icon>
            </a>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5 sm:gap-3.5">
            @for (cat of categories(); track cat.id) {
              <app-category-card [category]="cat"></app-category-card>
            }
          </div>
        </section>

        <!-- 2. Authorized Partner Brands (Animated Colored Marquee) -->
        <section class="bg-white p-3.5 sm:p-5 rounded-lg border border-[#E6E2DA] overflow-hidden">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 mb-4 pb-3 border-b border-[#EFECE6]">
            <div>
              <div class="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#B91C1C]">
                <mat-icon class="text-xs">verified</mat-icon>
                <span>100% Genuine Brand Stock</span>
              </div>
              <h2 class="font-display text-base sm:text-lg font-bold text-[#1C1917] tracking-tight mt-0.5">
                Authorized Partner Brands
              </h2>
              <p class="text-xs text-[#78716C] mt-0.5">
                Original manufacturer warranty &amp; certified company installation with every purchase
              </p>
            </div>

            <a
              routerLink="/catalogue"
              class="text-xs font-semibold text-[#B91C1C] hover:text-[#991B1B] inline-flex items-center gap-0.5 shrink-0 transition-colors"
            >
              <span>Shop All Brands</span>
              <mat-icon class="text-sm">chevron_right</mat-icon>
            </a>
          </div>

          <div class="brand-marquee-wrapper relative overflow-hidden py-1">
            <div class="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-12 bg-gradient-to-r from-white to-transparent z-10"></div>
            <div class="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-12 bg-gradient-to-l from-white to-transparent z-10"></div>

            <div class="flex w-max animate-brand-marquee py-0.5">
              <div class="flex items-center gap-2.5 sm:gap-3.5 pr-2.5 sm:pr-3.5 shrink-0">
                @for (brand of brands(); track brand.name) {
                  <button
                    type="button"
                    (click)="filterByBrand(brand.name)"
                    class="w-36 sm:w-44 lg:w-48 shrink-0 flex flex-col items-center justify-center px-3.5 py-3 border rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer group {{ brand.cardClass }}"
                  >
                    <span class="font-display text-xs sm:text-sm font-bold tracking-wider transition-transform duration-200 group-hover:scale-105 {{ brand.titleClass }}">
                      {{ brand.logoText }}
                    </span>
                    <span class="text-[10px] sm:text-[11px] font-medium mt-0.5 truncate max-w-full {{ brand.tagClass }}">
                      {{ brand.tag }}
                    </span>
                  </button>
                }
              </div>

              <div class="flex items-center gap-2.5 sm:gap-3.5 pr-2.5 sm:pr-3.5 shrink-0" aria-hidden="true">
                @for (brand of brands(); track brand.name) {
                  <button
                    type="button"
                    tabindex="-1"
                    (click)="filterByBrand(brand.name)"
                    class="w-36 sm:w-44 lg:w-48 shrink-0 flex flex-col items-center justify-center px-3.5 py-3 border rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer group {{ brand.cardClass }}"
                  >
                    <span class="font-display text-xs sm:text-sm font-bold tracking-wider transition-transform duration-200 group-hover:scale-105 {{ brand.titleClass }}">
                      {{ brand.logoText }}
                    </span>
                    <span class="text-[10px] sm:text-[11px] font-medium mt-0.5 truncate max-w-full {{ brand.tagClass }}">
                      {{ brand.tag }}
                    </span>
                  </button>
                }
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Best Deals of the Day (Immediate Price Value Picks) -->
        <section class="bg-white rounded-lg border border-[#E6E2DA] overflow-hidden">
          <div class="px-3.5 py-3.5 sm:px-5 sm:py-4 bg-[#FAF9F7] border-b border-[#E6E2DA] flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 sm:gap-3">
              <div class="w-1 h-6 rounded-full bg-[#B91C1C] shrink-0"></div>
              <h2 class="font-display text-base sm:text-lg font-bold text-[#1C1917] tracking-tight leading-snug">
                Best Deals of the Day
              </h2>
            </div>

            <a
              routerLink="/catalogue"
              [queryParams]="{ minDiscount: 30 }"
              class="bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-xs px-3.5 py-2 rounded-lg transition-colors shrink-0 inline-flex items-center gap-1"
            >
              <span>View All Deals</span>
              <mat-icon class="text-sm">arrow_forward</mat-icon>
            </a>
          </div>

          <div class="p-3.5 sm:p-5">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
              @for (deal of bestDeals().slice(0, 4); track deal.id) {
                <app-product-card [product]="deal" layout="grid"></app-product-card>
              }
            </div>
          </div>
        </section>

        <!-- 4. Verified Google Customer Reviews Slider (Early Trust Proof After Deals) -->
        <app-google-reviews></app-google-reviews>

        <!-- 5. Official Brand Product Videos & Live Demos (Rich Dark Cinema Break) -->
        <app-brand-videos></app-brand-videos>

        <!-- 6. Showroom Offers & Finance Highlights -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          @for (offer of offers(); track offer.title) {
            <div class="bg-gradient-to-br {{ offer.gradient }} text-white p-4 sm:p-5 rounded-lg border border-black/10 flex flex-col justify-between space-y-4">
              <div class="space-y-1.5">
                <p class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-white/75">
                  {{ offer.badge }}
                </p>
                <h3 class="font-display text-base sm:text-lg font-bold leading-snug text-white">
                  {{ offer.title }}
                </h3>
                <p class="text-xs text-white/85 leading-relaxed">
                  {{ offer.subtitle }}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  (click)="onOfferClick(offer.category)"
                  class="bg-white text-[#1C1917] hover:bg-[#F7F6F2] font-medium text-xs px-3.5 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{{ offer.ctaText }}</span>
                  <mat-icon class="text-sm">arrow_forward</mat-icon>
                </button>
              </div>
            </div>
          }
        </section>

        <!-- 7. Featured Appliances Showcase -->
        <section class="bg-white p-3.5 sm:p-5 rounded-lg border border-[#E6E2DA]">
          <div class="flex items-end justify-between gap-3 mb-4 pb-3 border-b border-[#EFECE6]">
            <div>
              <h2 class="font-display text-base sm:text-lg font-bold text-[#1C1917] tracking-tight">
                Featured Appliances
              </h2>
              <p class="text-xs text-[#78716C] mt-0.5">
                Popular inverter ACs, frost-free refrigerators, and 4K Google TVs in Indore
              </p>
            </div>

            <a
              routerLink="/catalogue"
              class="text-xs font-semibold text-[#B91C1C] hover:text-[#991B1B] inline-flex items-center gap-0.5 shrink-0 transition-colors"
            >
              <span>Explore All</span>
              <mat-icon class="text-sm">chevron_right</mat-icon>
            </a>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
            @for (prod of featuredProducts().slice(0, 4); track prod.id) {
              <app-product-card [product]="prod" layout="grid"></app-product-card>
            }
          </div>
        </section>

        <!-- 8. Why Families Trust Anil Appliances -->
        <section class="bg-white p-4 sm:p-6 rounded-lg border border-[#E6E2DA]">
          <div class="max-w-2xl mb-5">
            <p class="text-[#B91C1C] font-semibold text-[11px] sm:text-xs uppercase tracking-wider">
              Serving Indore &amp; Malwa Since 1998
            </p>
            <h2 class="font-display text-lg sm:text-xl font-bold text-[#1C1917] mt-1 tracking-tight">
              Why Families Trust Anil Appliances
            </h2>
            <p class="text-xs text-[#78716C] mt-1">
              Over 25 years of honest pricing, genuine brand stock, and dependable local service
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            @for (item of whyChooseUs(); track item.title) {
              <div class="flex items-start gap-3 p-3.5 rounded-lg bg-[#FAF9F7] border border-[#EFECE6]">
                <div class="w-9 h-9 rounded-md bg-white border border-[#E6E2DA] text-[#B91C1C] flex items-center justify-center shrink-0">
                  <mat-icon class="text-lg">{{ item.icon }}</mat-icon>
                </div>
                <div>
                  <h3 class="font-display text-xs sm:text-sm font-bold text-[#1C1917]">{{ item.title }}</h3>
                  <p class="text-xs text-[#57534E] mt-1 leading-relaxed">{{ item.description }}</p>
                </div>
              </div>
            }
          </div>
        </section>

        <!-- 9. Visit Our Indore Showroom -->
        <section>
          <div class="mb-3.5">
            <h2 class="font-display text-base sm:text-lg font-bold text-[#1C1917] tracking-tight">
              Visit Our Indore Showroom
            </h2>
            <p class="text-xs text-[#78716C] mt-0.5">
              170, Jawahar Marg with customer parking and live appliance demonstrations
            </p>
          </div>
          <app-store-location></app-store-location>
        </section>

      </div>
    </div>
  `
})
export class HomePageComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  readonly productService = inject(ProductService);
  readonly enquiryService = inject(EnquiryService);

  readonly categories = this.productService.categories;
  readonly brands = this.productService.brands;
  readonly bestDeals = this.productService.bestDeals;
  readonly featuredProducts = this.productService.featuredProducts;
  readonly whyChooseUs = this.productService.whyChooseUs;
  readonly offers = this.productService.offers;

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    const urls = new Set<string>();
    for (const c of this.categories()) urls.add(c.image);
    for (const d of this.bestDeals().slice(0, 4)) urls.add(d.primaryImage);
    for (const p of this.featuredProducts().slice(0, 4)) urls.add(p.primaryImage);
    for (const src of urls) {
      const img = new Image();
      img.src = src;
    }
  }

  filterByBrand(brand: string) {
    this.productService.resetFilters();
    this.productService.toggleBrandFilter(brand);
    this.router.navigate(['/catalogue'], {
      queryParams: { brand }
    });
  }

  onOfferClick(category: string) {
    if (category === 'all') {
      this.router.navigate(['/catalogue']);
    } else {
      this.productService.selectedCategory.set(category);
      this.productService.updateFilter({ category });
      this.router.navigate(['/catalogue'], {
        queryParams: { category }
      });
    }
  }
}
