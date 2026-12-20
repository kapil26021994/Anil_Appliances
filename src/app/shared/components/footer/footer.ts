import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ProductService } from '../../../core/services/product.service';
import { EnquiryService } from '../../../core/services/enquiry.service';
import { BUSINESS_CONFIG } from '../../../core/config/business.config';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-[#181615] text-white border-t border-[#292524] mt-10 sm:mt-14 text-xs pb-16 sm:pb-0">

      <!-- Top Assurance Strip -->
      <div class="border-b border-[#292524] py-5 bg-[#1C1917]">
        <div class="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-10">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white/5 border border-white/10 text-[#F87171] flex items-center justify-center shrink-0">
                <mat-icon class="text-base sm:text-lg">verified</mat-icon>
              </div>
              <div class="min-w-0">
                <p class="font-display font-semibold text-white text-xs sm:text-sm truncate">100% Genuine Brands</p>
                <p class="text-[#A8A29E] text-[11px] truncate">Authorized Indian Dealer</p>
              </div>
            </div>

            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white/5 border border-white/10 text-[#E7E5E4] flex items-center justify-center shrink-0">
                <mat-icon class="text-base sm:text-lg">local_shipping</mat-icon>
              </div>
              <div class="min-w-0">
                <p class="font-display font-semibold text-white text-xs sm:text-sm truncate">Indore Delivery</p>
                <p class="text-[#A8A29E] text-[11px] truncate">Same-Day &amp; Express Transit</p>
              </div>
            </div>

            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white/5 border border-white/10 text-[#4ADE80] flex items-center justify-center shrink-0">
                <mat-icon class="text-base sm:text-lg">currency_rupee</mat-icon>
              </div>
              <div class="min-w-0">
                <p class="font-display font-semibold text-white text-xs sm:text-sm truncate">Best In-Store Price</p>
                <p class="text-[#A8A29E] text-[11px] truncate">Extra Exchange Bonus</p>
              </div>
            </div>

            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white/5 border border-white/10 text-[#E7E5E4] flex items-center justify-center shrink-0">
                <mat-icon class="text-base sm:text-lg">credit_score</mat-icon>
              </div>
              <div class="min-w-0">
                <p class="font-display font-semibold text-white text-xs sm:text-sm truncate">Easy Bajaj 0% EMI</p>
                <p class="text-[#A8A29E] text-[11px] truncate">Paperless Financing</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Footer Columns -->
      <div class="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-10 py-8 sm:py-10">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">

          <!-- Col 1: About & Branding -->
          <div class="lg:col-span-2 space-y-3">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-md bg-[#B91C1C] text-white flex items-center justify-center font-display font-bold text-base">
                A
              </div>
              <span class="font-display font-bold text-base tracking-tight text-white">
                {{ config.name }}
              </span>
            </div>

            <p class="text-[#A8A29E] text-xs leading-relaxed max-w-md">
              {{ config.tagline }}. Since {{ config.establishmentYear }}, ANIL APPLIANCES has been Central India's trusted destination for genuine air conditioners, refrigerators, smart televisions, and kitchen appliances.
            </p>

            <p class="inline-flex items-center gap-1.5 text-[#D6D3CD] text-xs">
              <mat-icon class="text-sm text-[#4ADE80]">verified</mat-icon>
              <span>{{ config.address.verificationNote }}</span>
            </p>

            <!-- Contact Icon Row -->
            <div class="flex items-center gap-2 pt-1">
              <a
                [href]="enquiryService.getGeneralWhatsAppUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="w-8 h-8 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white flex items-center justify-center transition-colors"
                title="Chat on WhatsApp"
                aria-label="Chat on WhatsApp"
              >
                <mat-icon class="text-sm">chat</mat-icon>
              </a>
              <a
                [href]="'tel:' + config.phone"
                class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
                title="Call Phone"
                aria-label="Call Phone"
              >
                <mat-icon class="text-sm">call</mat-icon>
              </a>
              <a
                [href]="config.mapsDirectionsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
                title="Google Maps Location"
                aria-label="Google Maps Location"
              >
                <mat-icon class="text-sm">location_on</mat-icon>
              </a>
              <a
                [href]="'mailto:' + config.email"
                class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
                title="Email Us"
                aria-label="Email Us"
              >
                <mat-icon class="text-sm">mail</mat-icon>
              </a>
            </div>
          </div>

          <!-- Col 2: Categories -->
          <div>
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] mb-2.5">
              Categories
            </h4>
            <ul class="space-y-1.5 text-xs text-[#D6D3CD]">
              @for (cat of categories().slice(0, 6); track cat.id) {
                <li>
                  <a
                    [routerLink]="['/catalogue']"
                    [queryParams]="{ category: cat.id }"
                    class="hover:text-white transition-colors"
                  >
                    {{ cat.name }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Col 3: Showroom Timings -->
          <div>
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] mb-2.5">
              Showroom Timings
            </h4>
            <ul class="space-y-1.5 text-xs text-[#D6D3CD]">
              <li class="flex items-start gap-1.5">
                <mat-icon class="text-xs text-[#A8A29E] shrink-0 mt-0.5">schedule</mat-icon>
                <span>{{ config.timings.weekdays }}</span>
              </li>
              <li class="flex items-start gap-1.5">
                <mat-icon class="text-xs text-[#A8A29E] shrink-0 mt-0.5">schedule</mat-icon>
                <span>{{ config.timings.sunday }}</span>
              </li>
              <li class="flex items-start gap-1.5">
                <mat-icon class="text-xs text-[#4ADE80] shrink-0 mt-0.5">celebration</mat-icon>
                <span>{{ config.timings.holidays }}</span>
              </li>
              <li class="pt-1.5">
                <a routerLink="/contact" class="text-[#F87171] hover:text-white font-medium inline-flex items-center gap-1 transition-colors">
                  <span>Visit Showroom</span>
                  <mat-icon class="text-xs">arrow_forward</mat-icon>
                </a>
              </li>
            </ul>
          </div>

          <!-- Col 4: Store Address -->
          <div>
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] mb-2.5">
              Store Address
            </h4>
            <div class="space-y-1 text-xs text-[#D6D3CD]">
              <p class="font-semibold text-white">{{ config.legalName }}</p>
              <p>{{ config.address.line1 }}</p>
              <p class="text-[#A8A29E]">{{ config.address.landmark }}</p>
              <p>{{ config.address.city }}, {{ config.address.state }} - {{ config.address.pincode }}</p>

              <div class="pt-2">
                <a
                  [href]="config.mapsDirectionsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/15 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                >
                  <mat-icon class="text-xs text-[#F87171]">directions</mat-icon>
                  <span>Driving Directions</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        <!-- Popular Brands Strip -->
        <div class="mt-8 pt-5 border-t border-[#292524]">
          <p class="text-[11px] text-[#78716C] uppercase tracking-wider mb-2 font-semibold">
            Authorized Partner Brands in Indore:
          </p>
          <div class="flex flex-wrap items-center gap-2 text-xs text-[#A8A29E]">
            @for (brand of brands(); track brand.name) {
              <a
                [routerLink]="['/catalogue']"
                [queryParams]="{ brand: brand.name }"
                class="hover:text-white transition-colors after:content-['·'] last:after:content-[''] after:ml-2 after:text-[#44403C]"
              >
                {{ brand.name }}
              </a>
            }
          </div>
        </div>

        <!-- Copyright -->
        <div class="mt-6 pt-5 border-t border-[#292524] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#78716C]">
          <p>© {{ currentYear }} ANIL APPLIANCES, Jawahar Marg, Indore. All Rights Reserved.</p>
          <p class="text-center sm:text-right">
            Bringing Comfort to Your Home
          </p>
        </div>

      </div>
    </footer>
  `
})
export class FooterComponent {
  readonly config = BUSINESS_CONFIG;
  private readonly productService = inject(ProductService);
  readonly enquiryService = inject(EnquiryService);

  readonly categories = this.productService.categories;
  readonly brands = this.productService.brands;
  readonly currentYear = new Date().getFullYear();
}
