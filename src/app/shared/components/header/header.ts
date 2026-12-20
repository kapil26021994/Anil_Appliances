import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { SearchComponent } from '../search/search';
import { WhatsAppButtonComponent } from '../whatsapp-button/whatsapp-button';
import { EnquiryService } from '../../../core/services/enquiry.service';
import { BUSINESS_CONFIG } from '../../../core/config/business.config';

@Component({
  selector: 'app-header',
  imports: [RouterLink, MatIconModule, SearchComponent, WhatsAppButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'contents'
  },
  template: `
    <!-- Slim Flagship Store Info Strip -->
    <aside class="bg-[#1C1917] text-[#D6D3CD] text-[11px] py-1 px-3 sm:px-5 lg:px-8 2xl:px-10">
      <div class="w-full max-w-[1600px] mx-auto flex items-center justify-between gap-3">
        <div class="flex items-center gap-1.5 truncate">
          <span class="font-medium text-white shrink-0">Jawahar Marg Showroom</span>
          <span class="text-[#78716C] shrink-0">·</span>
          <span class="truncate text-[#D6D3CD]">
            {{ config.address.line1 }}, {{ config.address.city }} · Free Delivery &amp; 0% EMI
          </span>
        </div>
        <div class="hidden md:flex items-center gap-3.5 shrink-0 text-[#D6D3CD]">
          <a [href]="'tel:' + config.phone" class="hover:text-white inline-flex items-center gap-1 transition-colors font-mono text-[11px]">
            <mat-icon class="text-xs text-[#E5E2DC]">call</mat-icon>
            <span>{{ config.phoneDisplay }}</span>
          </a>
          <span class="text-[#44403C]">|</span>
          <span class="inline-flex items-center gap-1">
            <mat-icon class="text-xs text-[#A8A29E]">schedule</mat-icon>
            <span>10:30 AM – 9:00 PM</span>
          </span>
        </div>
      </div>
    </aside>

    <!-- Main Crisp Showroom Navigation Bar -->
    <header class="bg-white text-[#1C1917] sticky top-0 z-40 border-b border-[#E6E2DA] shadow-[0_1px_2px_rgba(28,25,23,0.04)] h-[83px] sm:h-[57px]">
      <div class="w-full max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8 2xl:px-10 py-1.5 sm:py-2.5">
        <div class="flex items-center justify-between gap-2 sm:gap-5 h-8 sm:h-9">

          <!-- Zone 1: Heritage Brand Monogram & Wordmark -->
          <div class="flex items-center gap-2 shrink-0 min-w-0">
            <button
              type="button"
              (click)="isMobileMenuOpen.set(!isMobileMenuOpen())"
              class="lg:hidden p-1.5 -ml-1 text-[#1C1917] hover:bg-[#F7F6F2] rounded-lg cursor-pointer transition-colors"
              aria-label="Toggle navigation menu"
            >
              <mat-icon class="text-xl">{{ isMobileMenuOpen() ? 'close' : 'menu' }}</mat-icon>
            </button>

            <a routerLink="/" class="flex items-center gap-2 group text-left cursor-pointer min-w-0">
              <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#B91C1C] text-white flex items-center justify-center font-display font-bold text-base sm:text-lg tracking-tight shrink-0 group-hover:bg-[#991B1B] transition-colors">
                A
              </div>
              <div class="flex flex-col min-w-0">
                <span class="font-display font-bold text-sm sm:text-base tracking-tight leading-none text-[#1C1917] group-hover:text-[#B91C1C] transition-colors truncate">
                  ANIL APPLIANCES
                </span>
                <span class="text-[10px] text-[#78716C] font-medium mt-0.5 leading-none truncate">
                  Indore · Bringing Comfort Home
                </span>
              </div>
            </a>
          </div>

          <!-- Zone 2: Central Search Bar -->
          <div class="hidden sm:block flex-1 max-w-xl xl:max-w-2xl px-1">
            <app-search></app-search>
          </div>

          <!-- Zone 3: Cohesive Showroom Actions -->
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">

            <!-- Store Location Text Link -->
            <a
              routerLink="/contact"
              class="hidden lg:inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#1C1917] px-2 py-1.5 rounded-lg hover:bg-[#F7F6F2] transition-colors whitespace-nowrap"
            >
              <mat-icon class="text-sm text-[#78716C]">location_on</mat-icon>
              <span>Visit Store</span>
            </a>

            <!-- Call Link (Compact) -->
            <a
              [href]="enquiryService.getCallUrl()"
              class="hidden md:inline-flex items-center gap-1 text-xs font-medium text-[#44403C] hover:text-[#1C1917] px-2.5 py-1.5 rounded-lg border border-[#E6E2DA] hover:border-[#D6D3CD] bg-[#FAF9F7] hover:bg-[#F2F0EB] transition-colors whitespace-nowrap"
              title="Call Jawahar Marg Showroom"
            >
              <mat-icon class="text-sm text-[#B91C1C]">call</mat-icon>
              <span>Call Store</span>
            </a>

            <!-- WhatsApp Compact Action -->
            <div class="hidden lg:block">
              <app-whatsapp-button variant="header"></app-whatsapp-button>
            </div>

            <!-- Quote Basket Trigger (Compact Dark Charcoal Anchor) -->
            <button
              type="button"
              (click)="enquiryService.toggleEnquiryDrawer(true)"
              class="relative inline-flex items-center gap-1.5 bg-[#1C1917] hover:bg-[#292524] text-white px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer active:scale-[0.98] whitespace-nowrap"
              title="View your shortlisted appliances for quote"
              aria-label="Open quote basket"
            >
              <mat-icon class="text-sm text-[#F7F6F2]">receipt_long</mat-icon>
              <span class="hidden sm:inline">Quote Basket</span>

              @if (enquiryService.shortlistCount() > 0) {
                <span class="bg-[#B91C1C] text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-[16px] leading-none text-center tabular-nums">
                  {{ enquiryService.shortlistCount() }}
                </span>
              }
            </button>

          </div>

        </div>

        <!-- Mobile Search Bar -->
        <div class="block sm:hidden mt-1.5">
          <app-search></app-search>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      @if (isMobileMenuOpen()) {
        <div class="lg:hidden fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button
            type="button"
            aria-label="Close mobile menu backdrop"
            class="fixed inset-0 bg-[#1C1917]/50 backdrop-blur-xs w-full h-full border-0 p-0 cursor-default"
            (click)="isMobileMenuOpen.set(false)"
          ></button>
          <div class="relative z-10 w-[82%] max-w-xs bg-white text-[#1C1917] h-full p-4 overflow-y-auto shadow-2xl flex flex-col justify-between border-r border-[#E6E2DA]">

            <div class="space-y-4">
              <div class="border-b border-[#E6E2DA] pb-3 flex items-center justify-between">
                <div>
                  <h3 class="font-display font-bold text-[#1C1917] text-sm">ANIL APPLIANCES</h3>
                  <p class="text-[11px] text-[#78716C]">170, Jawahar Marg, Indore</p>
                </div>
                <button
                  type="button"
                  (click)="isMobileMenuOpen.set(false)"
                  class="p-1.5 text-[#78716C] hover:text-[#1C1917] hover:bg-[#F7F6F2] rounded-lg cursor-pointer"
                  aria-label="Close menu"
                >
                  <mat-icon class="text-lg">close</mat-icon>
                </button>
              </div>

              <nav class="space-y-1">
                <a
                  routerLink="/"
                  (click)="isMobileMenuOpen.set(false)"
                  class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#44403C] hover:bg-[#F7F6F2] hover:text-[#B91C1C] transition-colors"
                >
                  <mat-icon class="text-base text-[#78716C]">home</mat-icon>
                  <span>Home</span>
                </a>
                <a
                  routerLink="/catalogue"
                  (click)="isMobileMenuOpen.set(false)"
                  class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#44403C] hover:bg-[#F7F6F2] hover:text-[#B91C1C] transition-colors"
                >
                  <mat-icon class="text-base text-[#78716C]">category</mat-icon>
                  <span>All Appliances Catalogue</span>
                </a>
                <a
                  routerLink="/contact"
                  (click)="isMobileMenuOpen.set(false)"
                  class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#44403C] hover:bg-[#F7F6F2] hover:text-[#B91C1C] transition-colors"
                >
                  <mat-icon class="text-base text-[#78716C]">storefront</mat-icon>
                  <span>Store Location &amp; Directions</span>
                </a>
              </nav>

              <div class="pt-3.5 border-t border-[#E6E2DA] space-y-2">
                <app-whatsapp-button [fullWidth]="true" variant="primary" label="WhatsApp Store Enquiry"></app-whatsapp-button>
                <a
                  [href]="enquiryService.getCallUrl()"
                  class="w-full flex items-center justify-center gap-1.5 border border-[#E6E2DA] hover:bg-[#F7F6F2] text-[#1C1917] font-medium py-2 px-3 rounded-lg text-xs transition-colors"
                >
                  <mat-icon class="text-sm text-[#B91C1C]">call</mat-icon>
                  <span>Call Store: {{ config.phoneDisplay }}</span>
                </a>
              </div>
            </div>

            <div class="pt-3 border-t border-[#E6E2DA] text-center text-[11px] text-[#78716C]">
              <p class="font-medium text-[#44403C]">Bringing Comfort to Your Home</p>
              <p class="mt-0.5">Indore, Madhya Pradesh</p>
            </div>

          </div>
        </div>
      }
    </header>
  `
})
export class HeaderComponent {
  readonly config = BUSINESS_CONFIG;
  readonly enquiryService = inject(EnquiryService);
  readonly isMobileMenuOpen = signal<boolean>(false);
}
