import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../../core/models/product.model';
import { EnquiryService } from '../../../core/services/enquiry.service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (layout() === 'list') {
      <!-- Editorial List Layout -->
      <article class="bg-white rounded-xl border border-[#E6E2DA] hover:border-[#C7C1B5] hover:shadow-sm transition-all duration-200 p-3.5 sm:p-4 flex flex-col md:flex-row gap-4 sm:gap-5 relative group">

        <!-- Image & Shortlist Stage -->
        <div class="relative w-full h-44 md:h-auto md:w-56 shrink-0 flex items-center justify-center p-3 bg-white rounded-lg border border-[#EFECE6] overflow-hidden">
          <a [routerLink]="['/product', product().id]" class="absolute inset-0 p-3 flex items-center justify-center">
            <img
              [src]="product().primaryImage"
              [alt]="product().name"
              referrerpolicy="no-referrer"
              class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              loading="eager"
              decoding="sync"
              (error)="onImageError($event)"
            />
          </a>

          <button
            type="button"
            (click)="toggleShortlist($event)"
            class="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 hover:bg-white text-[#78716C] hover:text-[#B91C1C] border border-[#E6E2DA] shadow-xs flex items-center justify-center transition-colors cursor-pointer z-10"
            [class.text-[#B91C1C]]="isShortlisted()"
            [title]="isShortlisted() ? 'Remove from Quote Basket' : 'Add to Quote Basket'"
            [attr.aria-label]="isShortlisted() ? 'Remove from Quote Basket' : 'Add to Quote Basket'"
          >
            <mat-icon class="text-sm">
              {{ isShortlisted() ? 'bookmark' : 'bookmark_border' }}
            </mat-icon>
          </button>

          @if (product().dealTag) {
            <span class="absolute top-2 left-2 bg-[#B91C1C] text-white font-semibold text-[10px] px-1.5 py-0.5 rounded-sm tracking-wide uppercase z-10">
              {{ product().dealTag }}
            </span>
          }
        </div>

        <!-- Center: Details & Highlights -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-[11px] font-bold text-[#B91C1C] uppercase tracking-wider">{{ product().brand }}</span>
            <span class="text-[#D6D3CD]">·</span>
            <span class="text-[11px] text-[#78716C] font-mono">{{ product().modelNumber }}</span>
          </div>

          <a [routerLink]="['/product', product().id]">
            <h3 class="font-display text-sm sm:text-base font-bold text-[#1C1917] group-hover:text-[#B91C1C] transition-colors line-clamp-2 leading-snug">
              {{ product().name }}
            </h3>
          </a>

          <div class="flex flex-wrap items-center gap-2 mt-1.5 text-xs">
            <span class="inline-flex items-center gap-0.5 bg-[#15803D] text-white font-semibold text-[10px] leading-none px-1.5 py-0.5 rounded-sm tabular-nums">
              <span>{{ product().rating }}</span>
              <span class="text-[9px]">★</span>
            </span>
            <span class="text-[#78716C] tabular-nums text-[11px]">({{ product().ratingCount.toLocaleString('en-IN') }} ratings)</span>
            <span class="text-[#D6D3CD]">·</span>
            <span class="text-[#44403C] font-medium text-[11px]">Authorized Warranty</span>
          </div>

          <ul class="mt-2.5 space-y-1 text-xs text-[#57534E]">
            @for (hl of product().highlights.slice(0, 3); track hl) {
              <li class="flex items-center gap-1.5 line-clamp-1">
                <mat-icon class="text-xs text-[#15803D] shrink-0">check_circle</mat-icon>
                <span class="truncate">{{ hl }}</span>
              </li>
            }
          </ul>

          <p class="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#15803D]">
            <mat-icon class="text-sm">local_shipping</mat-icon>
            <span>Same-day express delivery across Indore</span>
          </p>
        </div>

        <!-- Right Side: Price & CTAs -->
        <div class="w-full md:w-56 shrink-0 md:border-l md:border-[#EFECE6] md:pl-4 flex flex-col justify-between pt-3 md:pt-0 border-t border-[#EFECE6] md:border-t-0">
          <div>
            <div class="flex items-baseline gap-2 tabular-nums">
              <span class="font-display text-lg sm:text-xl font-bold text-[#1C1917]">
                ₹{{ product().price.toLocaleString('en-IN') }}
              </span>
              <span class="text-xs text-[#A8A29E] line-through">
                ₹{{ product().mrp.toLocaleString('en-IN') }}
              </span>
            </div>

            <p class="text-xs font-semibold text-[#15803D] mt-0.5 tabular-nums">
              ↓ {{ product().discountPercent }}% off · Save ₹{{ (product().mrp - product().price).toLocaleString('en-IN') }}
            </p>

            <p class="text-[11px] text-[#78716C] mt-1">
              Best in-store quote at Jawahar Marg
            </p>
          </div>

          <div class="mt-3.5 grid grid-cols-2 md:grid-cols-1 gap-2">
            <a
              [href]="whatsappEnquiryUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full flex items-center justify-center gap-1.5 bg-[#15803D] hover:bg-[#166534] text-white font-medium py-2 px-3 rounded-lg text-xs transition-colors"
            >
              <svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.55 0 8.25 3.7 8.25 8.24 0 2.2-.86 4.28-2.42 5.83a8.21 8.21 0 0 1-5.83 2.42c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3Z"/>
              </svg>
              <span>WhatsApp</span>
            </a>

            <a
              [routerLink]="['/product', product().id]"
              class="w-full flex items-center justify-center gap-1 bg-[#1C1917] hover:bg-[#292524] text-white font-medium py-2 px-3 rounded-lg text-xs transition-colors"
            >
              <span>View Details</span>
              <mat-icon class="text-sm">chevron_right</mat-icon>
            </a>
          </div>
        </div>

      </article>
    } @else {
      <!-- Clean, Minimal App Grid Card -->
      <article class="bg-white rounded-xl border border-[#E6E2DA] hover:border-[#C7C1B5] hover:shadow-sm transition-all duration-200 overflow-hidden flex flex-col justify-between h-full group">

        <div class="flex-1 flex flex-col">
          <!-- Image Container with Compact Overlaid Rating & Wishlist -->
          <div class="relative w-full h-36 sm:h-48 bg-white border-b border-[#EFECE6] p-2 sm:p-2.5 flex items-center justify-center shrink-0 overflow-hidden">
            <a [routerLink]="['/product', product().id]" class="absolute inset-0 p-2 sm:p-2.5 flex items-center justify-center">
              <img
                [src]="product().primaryImage"
                [alt]="product().name"
                referrerpolicy="no-referrer"
                class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                loading="eager"
                decoding="sync"
                (error)="onImageError($event)"
              />
            </a>

            <!-- Wishlist Bookmark Top-Right -->
            <button
              type="button"
              (click)="toggleShortlist($event)"
              class="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/90 hover:bg-white text-[#78716C] hover:text-[#B91C1C] border border-[#E6E2DA] shadow-xs flex items-center justify-center transition-colors cursor-pointer z-10"
              [class.text-[#B91C1C]]="isShortlisted()"
              [title]="isShortlisted() ? 'Remove from Quote Basket' : 'Add to Quote Basket'"
              [attr.aria-label]="isShortlisted() ? 'Remove from Quote Basket' : 'Add to Quote Basket'"
            >
              <mat-icon class="text-xs">
                {{ isShortlisted() ? 'bookmark' : 'bookmark_border' }}
              </mat-icon>
            </button>

            <!-- Deal Tag Top-Left -->
            @if (product().dealTag) {
              <span class="absolute top-2 left-2 bg-[#B91C1C] text-white font-semibold text-[9px] px-1.5 py-0.5 rounded-sm tracking-wide uppercase z-10 shadow-xs">
                {{ product().dealTag }}
              </span>
            }

            <!-- Compact Overlaid Rating Badge Bottom-Left -->
            <div class="absolute bottom-2 left-2 inline-flex items-center gap-0.5 bg-[#15803D] text-white font-bold text-[9px] leading-none px-1.5 py-0.5 rounded shadow-xs tabular-nums z-10">
              <span>{{ product().rating }}</span>
              <span class="text-[8px]">★</span>
            </div>
          </div>

          <!-- Content Section -->
          <div class="p-2.5 sm:p-3 space-y-1 flex-1">
            <!-- Brand & Authorized Badge in 1 Clean Row -->
            <div class="flex items-center justify-between text-[10px] sm:text-[11px] gap-1">
              <span class="font-bold text-[#B91C1C] uppercase tracking-wider truncate">{{ product().brand }}</span>
              <span class="text-[9px] text-[#78716C] bg-[#FAF9F7] px-1.5 py-0.5 rounded border border-[#EFECE6] shrink-0 font-medium">
                Auth
              </span>
            </div>

            <!-- Product Title (1 line) -->
            <a [routerLink]="['/product', product().id]">
              <h4 class="font-display text-xs font-bold text-[#1C1917] group-hover:text-[#B91C1C] transition-colors line-clamp-1 leading-snug">
                {{ product().name }}
              </h4>
            </a>

            <!-- Responsive Aligned Pricing Row with Down Arrow -->
            <div class="pt-1.5 border-t border-[#F2F0EB] mt-1 flex flex-wrap items-baseline justify-between gap-x-1.5 gap-y-0.5 tabular-nums">
              <span class="font-display text-sm sm:text-[15px] font-bold text-[#1C1917]">
                ₹{{ product().price.toLocaleString('en-IN') }}
              </span>
              <div class="flex items-baseline gap-1">
                <span class="text-[10px] text-[#A8A29E] line-through">
                  ₹{{ product().mrp.toLocaleString('en-IN') }}
                </span>
                <span class="text-[10px] font-bold text-[#15803D] whitespace-nowrap">
                  ↓ {{ product().discountPercent }}% off
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Compact Clean Action Button -->
        <div class="px-2.5 pb-2.5 sm:px-3 sm:pb-3 pt-0">
          <a
            [href]="whatsappEnquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full flex items-center justify-center gap-1.5 bg-[#15803D] hover:bg-[#166534] text-white font-medium py-1.5 px-2.5 rounded-lg text-[11px] transition-colors shadow-xs"
            title="Instant WhatsApp Enquiry"
          >
            <svg class="w-3 h-3 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.55 0 8.25 3.7 8.25 8.24 0 2.2-.86 4.28-2.42 5.83a8.21 8.21 0 0 1-5.83 2.42c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3Z"/>
            </svg>
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

      </article>
    }
  `
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  readonly layout = input<'grid' | 'list'>('grid');

  private readonly enquiryService = inject(EnquiryService);

  readonly isShortlisted = computed(() => {
    return this.enquiryService.isShortlisted(this.product().id);
  });

  readonly whatsappEnquiryUrl = computed(() => {
    return this.enquiryService.getProductWhatsAppUrl(this.product());
  });

  toggleShortlist(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.enquiryService.toggleShortlist(this.product());
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement | null;
    if (!img || img.dataset['fallbackApplied']) return;
    img.dataset['fallbackApplied'] = '1';
    const fallbackByCategory: Record<string, string> = {
      'air-conditioners': '/assets/images/product_split_ac_studio_1796964816533.jpg',
      'refrigerators': '/assets/images/fridge_double_door_1797765403490.jpg',
      'washing-machines': '/assets/images/wm_front_load_studio_1796965172065.jpg',
      'led-tvs': '/assets/images/smart_oled_tv_studio_1796965170705.jpg',
      'air-coolers': '/assets/images/air_cooler_studio_1796965184009.jpg',
      'microwave-ovens': '/assets/images/microwave_convection_steel_1797765403790.jpg',
      'kitchen-appliances': '/assets/images/mixer_grinder_studio_1796965197612.jpg',
      'water-purifiers': '/assets/images/water_purifier_studio_1796965197455.jpg'
    };
    img.src = fallbackByCategory[this.product().category] || '/assets/images/product_split_ac_studio_1796964816533.jpg';
  }
}
