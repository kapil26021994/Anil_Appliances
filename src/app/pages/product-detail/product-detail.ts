import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';
import { ProductService } from '../../core/services/product.service';
import { EnquiryService } from '../../core/services/enquiry.service';
import { BUSINESS_CONFIG } from '../../core/config/business.config';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, MatIconModule, ProductCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (product(); as prod) {
      <div class="w-full max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8 2xl:px-10 py-4 sm:py-6 space-y-5">
        
        <!-- Breadcrumb (Desktop Only) -->
        <nav class="hidden lg:flex items-center gap-2 text-xs text-[#78716C] overflow-x-auto whitespace-nowrap">
          <a routerLink="/" class="hover:text-[#B91C1C] transition-colors">Home</a>
          <span class="text-[#D6D3CD]">/</span>
          <a routerLink="/catalogue" class="hover:text-[#B91C1C] transition-colors">Appliances</a>
          <span class="text-[#D6D3CD]">/</span>
          <a
            [routerLink]="['/catalogue']"
            [queryParams]="{ category: prod.category }"
            class="hover:text-[#B91C1C] capitalize transition-colors"
          >
            {{ prod.category.replace('-', ' ') }}
          </a>
          <span class="text-[#D6D3CD]">/</span>
          <span class="text-[#1C1917] font-semibold truncate max-w-xs">{{ prod.name }}</span>
        </nav>

        <!-- Main Product Presentation -->
        <div class="bg-white rounded-lg border border-[#E6E2DA] p-4 sm:p-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-start">
            
            <!-- Left Column: Gallery & Primary CTAs -->
            <div class="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-[114px] space-y-3.5">
              
              <!-- Large Product Image Showcase -->
              <div class="relative w-full aspect-[4/3] sm:aspect-square bg-white rounded-lg border border-[#EFECE6] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
                <img
                  [src]="selectedImage() || prod.primaryImage"
                  [alt]="prod.name"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-contain transition-all duration-300"
                />

                @if (prod.dealTag) {
                  <span class="absolute top-3 left-3 bg-[#B91C1C] text-white font-semibold text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-wide">
                    {{ prod.dealTag }}
                  </span>
                }

                <button
                  type="button"
                  (click)="toggleShortlist()"
                  class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white border border-[#E6E2DA] text-[#78716C] hover:text-[#B91C1C] flex items-center justify-center transition-colors cursor-pointer"
                  [class.text-[#B91C1C]]="isShortlisted()"
                  [title]="isShortlisted() ? 'Remove from Quote Basket' : 'Add to Quote Basket'"
                  [attr.aria-label]="isShortlisted() ? 'Remove from Quote Basket' : 'Add to Quote Basket'"
                >
                  <mat-icon class="text-base leading-none">
                    {{ isShortlisted() ? 'bookmark' : 'bookmark_border' }}
                  </mat-icon>
                </button>
              </div>

              <!-- Thumbnails Selector -->
              @if (prod.galleryImages.length > 1) {
                <div class="flex items-center gap-2 overflow-x-auto pb-1">
                  @for (img of prod.galleryImages; track img) {
                    <button
                      type="button"
                      (click)="selectedImage.set(img)"
                      class="w-14 h-14 rounded-md border p-1.5 bg-white cursor-pointer transition-all shrink-0"
                      [class.border-[#B91C1C]]="selectedImage() === img"
                      [class.ring-1]="selectedImage() === img"
                      [class.ring-[#B91C1C]]="selectedImage() === img"
                      [class.border-[#E6E2DA]]="selectedImage() !== img"
                    >
                      <img [src]="img" [alt]="prod.name" referrerpolicy="no-referrer" class="w-full h-full object-contain" />
                    </button>
                  }
                </div>
              }

              <!-- Immediate CTAs -->
              <div class="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  [href]="whatsappEnquiryUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full flex items-center justify-center gap-1.5 bg-[#15803D] hover:bg-[#166534] text-white font-medium py-2 px-3 rounded-lg text-xs transition-colors"
                >
                  <svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.55 0 8.25 3.7 8.25 8.24 0 2.2-.86 4.28-2.42 5.83a8.21 8.21 0 0 1-5.83 2.42c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3Z"/>
                  </svg>
                  <span>WhatsApp Offer</span>
                </a>

                <a
                  [href]="enquiryService.getCallUrl()"
                  class="w-full flex items-center justify-center gap-1.5 bg-[#1C1917] hover:bg-[#292524] text-white font-medium py-2 px-3 rounded-lg text-xs transition-colors"
                >
                  <mat-icon class="text-sm">phone</mat-icon>
                  <span>Call Store</span>
                </a>
              </div>

              <!-- Quote Basket Button -->
              <button
                type="button"
                (click)="toggleShortlist()"
                class="w-full flex items-center justify-center gap-1.5 border border-[#D6D3CD] hover:border-[#1C1917] hover:bg-[#FAF9F7] text-[#1C1917] font-medium py-2 px-3 rounded-lg text-xs transition-colors cursor-pointer"
              >
                <mat-icon class="text-sm text-[#B91C1C]">
                  {{ isShortlisted() ? 'remove_circle_outline' : 'add_circle_outline' }}
                </mat-icon>
                <span>{{ isShortlisted() ? 'Remove from Quote Basket' : 'Add to Quote Basket (Package Deal)' }}</span>
              </button>

            </div>

            <!-- Right Column: Specs, Pricing, Offers & Details -->
            <div class="lg:col-span-7 xl:col-span-8 space-y-5">
              
              <div>
                <div class="flex items-center gap-2 mb-1">
                  <span class="text-xs font-bold text-[#B91C1C] uppercase tracking-wider">{{ prod.brand }}</span>
                  <span class="text-[#D6D3CD]">·</span>
                  <span class="text-xs font-mono text-[#78716C]">Model: {{ prod.modelNumber }}</span>
                </div>

                <h1 class="font-display text-lg sm:text-xl font-bold text-[#1C1917] leading-snug tracking-tight">
                  {{ prod.name }}
                </h1>

                <div class="flex flex-wrap items-center gap-2.5 mt-2.5 text-xs">
                  <div class="inline-flex items-center gap-0.5 bg-[#15803D] text-white font-semibold text-[11px] px-1.5 py-0.5 rounded-sm tabular-nums leading-none">
                    <span>{{ prod.rating }}</span>
                    <span class="text-[9px]">★</span>
                  </div>
                  
                  <span class="text-[#78716C] tabular-nums">
                    {{ prod.ratingCount.toLocaleString('en-IN') }} Verified Ratings
                  </span>

                  <span class="text-[#D6D3CD]">·</span>

                  <span class="inline-flex items-center gap-1 text-[#44403C] font-medium">
                    <mat-icon class="text-sm text-[#B91C1C]">verified</mat-icon>
                    <span>Authorized Brand Dealer</span>
                  </span>
                </div>
              </div>

              <!-- Price Box -->
              <div class="p-3.5 sm:p-4 bg-[#FAF9F7] rounded-lg border border-[#E6E2DA]">
                <div class="flex flex-wrap items-baseline gap-2.5 tabular-nums">
                  <span class="font-display text-xl sm:text-2xl font-bold text-[#1C1917]">
                    ₹{{ prod.price.toLocaleString('en-IN') }}
                  </span>
                  <span class="text-xs sm:text-sm text-[#A8A29E] line-through">
                    ₹{{ prod.mrp.toLocaleString('en-IN') }}
                  </span>
                  <span class="text-xs sm:text-sm font-bold text-[#15803D]">
                    ↓ {{ prod.discountPercent }}% off
                  </span>
                </div>

                <p class="text-xs text-[#57534E] mt-1 tabular-nums">
                  Inclusive of all taxes · <strong class="text-[#1C1917]">Save ₹{{ (prod.mrp - prod.price).toLocaleString('en-IN') }}</strong> off MRP
                </p>

                <div class="mt-3 flex items-center gap-2 text-xs font-medium text-[#44403C] bg-white p-2.5 rounded-md border border-[#E6E2DA]">
                  <mat-icon class="text-base text-[#B91C1C]">verified_user</mat-icon>
                  <span>Warranty: {{ prod.warranty }}</span>
                </div>
              </div>

              <!-- Indore Store Festive Offers & Exchange -->
              <div class="space-y-2">
                <h3 class="text-xs font-bold text-[#1C1917] uppercase tracking-wider flex items-center gap-1.5">
                  <mat-icon class="text-sm text-[#B91C1C]">local_offer</mat-icon>
                  <span>Exclusive Indore Store Offers</span>
                </h3>
                <ul class="space-y-1.5 text-xs text-[#44403C]">
                  @for (offer of prod.indoreOffers; track offer) {
                    <li class="flex items-start gap-2 bg-[#F0FDF4]/70 p-2.5 rounded-md border border-[#DCFCE7]">
                      <mat-icon class="text-sm text-[#15803D] shrink-0 mt-0.5">check_circle</mat-icon>
                      <span class="font-medium">{{ offer }}</span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Delivery & Pincode Checker -->
              <div class="p-3.5 border border-[#E6E2DA] rounded-lg space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold uppercase tracking-wider text-[#44403C] flex items-center gap-1">
                    <mat-icon class="text-sm text-[#78716C]">location_on</mat-icon>
                    <span>Indore Delivery & Installation</span>
                  </span>
                  <span class="text-xs text-[#15803D] font-semibold shrink-0">Free Delivery</span>
                </div>

                <div class="flex items-center gap-2 max-w-sm">
                  <input
                    type="text"
                    [value]="pincodeInput()"
                    (input)="onPincodeChange($event)"
                    placeholder="Enter 6-digit Pincode (e.g. 452002)"
                    maxlength="6"
                    class="h-9 px-3 text-xs bg-[#FAF9F7] border border-[#D6D3CD] rounded-lg focus:bg-white focus:outline-none focus:border-[#1C1917] flex-1 font-mono"
                  />
                  <button
                    type="button"
                    (click)="checkPincode()"
                    class="h-9 px-3.5 bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-xs rounded-lg cursor-pointer transition-colors"
                  >
                    Check
                  </button>
                </div>

                @if (pincodeStatus()) {
                  <p class="text-xs font-medium text-[#15803D] flex items-center gap-1.5">
                    <mat-icon class="text-sm text-[#15803D]">local_shipping</mat-icon>
                    <span>{{ pincodeStatus() }}</span>
                  </p>
                }
              </div>

              <!-- Key Product Highlights -->
              <div class="space-y-2">
                <h3 class="text-xs font-bold text-[#1C1917] uppercase tracking-wider">
                  Product Highlights
                </h3>
                <ul class="space-y-1.5 text-xs text-[#44403C] list-disc list-inside bg-[#FAF9F7] p-3.5 rounded-md border border-[#EFECE6]">
                  @for (hl of prod.highlights; track hl) {
                    <li class="leading-relaxed">{{ hl }}</li>
                  }
                </ul>
              </div>

              <!-- Product Description -->
              <div class="space-y-1.5">
                <h3 class="text-xs font-bold text-[#1C1917] uppercase tracking-wider">
                  Description
                </h3>
                <p class="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {{ prod.description }}
                </p>
              </div>

              <!-- Technical Specifications Table -->
              <div class="space-y-2.5 pt-1">
                <h3 class="text-xs font-bold text-[#1C1917] uppercase tracking-wider">
                  Technical Specifications
                </h3>

                <div class="border border-[#E6E2DA] rounded-lg overflow-hidden text-xs">
                  @for (group of prod.specifications; track group.group) {
                    <div class="bg-[#FAF9F7] px-3.5 py-2 font-semibold text-[#1C1917] border-b border-[#E6E2DA]">
                      {{ group.group }}
                    </div>
                    <div class="divide-y divide-[#EFECE6]">
                      @for (item of group.items; track item.label) {
                        <div class="grid grid-cols-1 sm:grid-cols-3 px-3.5 py-2 bg-white">
                          <span class="text-[#78716C] font-medium">{{ item.label }}</span>
                          <span class="sm:col-span-2 text-[#1C1917] font-semibold">{{ item.value }}</span>
                        </div>
                      }
                    </div>
                  }
                </div>
              </div>

            </div>

          </div>
        </div>

        <!-- Related Products Section -->
        <section class="bg-white p-4 sm:p-5 rounded-lg border border-[#E6E2DA]">
          <div class="mb-3.5 pb-3 border-b border-[#EFECE6]">
            <h2 class="font-display text-base sm:text-lg font-bold text-[#1C1917]">
              Similar Appliances
            </h2>
            <p class="text-xs text-[#78716C] mt-0.5">
              Compare with other models available at our Indore showroom
            </p>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
            @for (related of relatedProducts(); track related.id) {
              <app-product-card [product]="related" layout="grid"></app-product-card>
            }
          </div>
        </section>

      </div>
    } @else {
      <div class="max-w-2xl mx-auto text-center py-16 px-4">
        <mat-icon class="text-4xl text-[#A8A29E] mb-2">error_outline</mat-icon>
        <h2 class="font-display text-lg font-bold text-[#1C1917]">Appliance Not Found</h2>
        <p class="text-xs text-[#78716C] mt-1">
          The requested model might be temporarily out of stock or relocated.
        </p>
        <a
          routerLink="/catalogue"
          class="mt-4 inline-block bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors"
        >
          Back to Catalogue
        </a>
      </div>
    }
  `
})
export class ProductDetailsPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  readonly enquiryService = inject(EnquiryService);
  readonly config = BUSINESS_CONFIG;

  readonly product = signal<Product | undefined>(undefined);
  readonly selectedImage = signal<string>('');
  readonly relatedProducts = signal<Product[]>([]);

  readonly pincodeInput = signal('452002');
  readonly pincodeStatus = signal('Eligible for Same-Day Express Delivery from 170 Jawahar Marg!');

  readonly isShortlisted = computed(() => {
    const p = this.product();
    return p ? this.enquiryService.isShortlisted(p.id) : false;
  });

  readonly whatsappEnquiryUrl = computed(() => {
    const p = this.product();
    return p ? this.enquiryService.getProductWhatsAppUrl(p) : '';
  });

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        const prod = this.productService.getProductById(id);
        this.product.set(prod);
        if (prod) {
          this.selectedImage.set(prod.primaryImage);
          this.relatedProducts.set(
            this.productService.getRelatedProducts(prod.id, prod.category, 4)
          );
        }
      }
    });
  }

  onPincodeChange(event: Event) {
    this.pincodeInput.set((event.target as HTMLInputElement).value);
  }

  checkPincode() {
    const pin = this.pincodeInput().trim();
    if (pin.startsWith('452')) {
      this.pincodeStatus.set(`Delivery available within 24 hours to Indore (${pin}) with free doorstep installation!`);
    } else {
      this.pincodeStatus.set(`Delivery available across MP to pin ${pin}. Contact store for exact dispatch time.`);
    }
  }

  toggleShortlist() {
    const p = this.product();
    if (p) {
      this.enquiryService.toggleShortlist(p);
    }
  }
}
