import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ProductService } from '../../../core/services/product.service';
import { EnquiryService } from '../../../core/services/enquiry.service';

interface PriceOption {
  label: string;
  min: number;
  max: number;
}

interface DiscountOption {
  label: string;
  value: number;
}

@Component({
  selector: 'app-product-filter',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="bg-white rounded-xl border border-[#E6E2DA] shadow-xs overflow-hidden divide-y divide-[#EFECE6]">

      <!-- Sidebar Header -->
      <div class="px-3.5 py-3 bg-[#FAF9F7] flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 rounded-md bg-[#1C1917] text-white flex items-center justify-center">
            <mat-icon class="text-sm">tune</mat-icon>
          </div>
          <div>
            <h3 class="font-display font-bold text-sm text-[#1C1917] leading-tight">Filters</h3>
            <p class="text-[11px] text-[#78716C] tabular-nums leading-tight mt-0.5">
              {{ filteredCount() }} matching models
            </p>
          </div>
        </div>

        @if (activeFilterCount() > 0) {
          <button
            type="button"
            (click)="resetAllFilters()"
            class="inline-flex items-center gap-1 text-[11px] font-medium text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] px-2 py-1 rounded-md cursor-pointer transition-colors"
          >
            <mat-icon class="text-xs">restart_alt</mat-icon>
            <span>Reset ({{ activeFilterCount() }})</span>
          </button>
        }
      </div>

      <!-- 1. Categories Section -->
      <div>
        <button
          type="button"
          (click)="toggleSection('categories')"
          class="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-[#FAF9F7]/60 transition-colors cursor-pointer"
          [attr.aria-expanded]="sections().categories"
        >
          <span class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#57534E]">
            <span>Categories</span>
            @if (filterState().category !== 'all') {
              <span class="w-1.5 h-1.5 rounded-full bg-[#B91C1C]"></span>
            }
          </span>
          <mat-icon
            class="text-base text-[#A8A29E] transition-transform duration-200"
            [class.rotate-180]="sections().categories"
          >
            expand_more
          </mat-icon>
        </button>

        @if (sections().categories) {
          <div class="px-2.5 pb-2.5 space-y-0.5">
            <button
              type="button"
              (click)="onCategoryChange('all')"
              class="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer border-l-2"
              [class.bg-[#FEF2F2]]="filterState().category === 'all'"
              [class.border-[#B91C1C]]="filterState().category === 'all'"
              [class.text-[#991B1B]]="filterState().category === 'all'"
              [class.font-semibold]="filterState().category === 'all'"
              [class.border-transparent]="filterState().category !== 'all'"
              [class.text-[#44403C]]="filterState().category !== 'all'"
              [class.hover:bg-[#FAF9F7]]="filterState().category !== 'all'"
            >
              <span class="flex items-center gap-2 min-w-0">
                <mat-icon
                  class="text-sm shrink-0"
                  [class.text-[#B91C1C]]="filterState().category === 'all'"
                  [class.text-[#A8A29E]]="filterState().category !== 'all'"
                >
                  grid_view
                </mat-icon>
                <span class="truncate">All Appliances</span>
              </span>
              <span
                class="text-[11px] tabular-nums px-1.5 py-0.5 rounded-md"
                [class.bg-[#FEE2E2]]="filterState().category === 'all'"
                [class.text-[#991B1B]]="filterState().category === 'all'"
                [class.bg-[#F7F6F2]]="filterState().category !== 'all'"
                [class.text-[#78716C]]="filterState().category !== 'all'"
              >
                {{ totalProductCount() }}
              </span>
            </button>

            @for (cat of categories(); track cat.id) {
              <button
                type="button"
                (click)="onCategoryChange(cat.id)"
                class="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer border-l-2"
                [class.bg-[#FEF2F2]]="filterState().category === cat.id"
                [class.border-[#B91C1C]]="filterState().category === cat.id"
                [class.text-[#991B1B]]="filterState().category === cat.id"
                [class.font-semibold]="filterState().category === cat.id"
                [class.border-transparent]="filterState().category !== cat.id"
                [class.text-[#44403C]]="filterState().category !== cat.id"
                [class.hover:bg-[#FAF9F7]]="filterState().category !== cat.id"
              >
                <span class="flex items-center gap-2 min-w-0">
                  <mat-icon
                    class="text-sm shrink-0"
                    [class.text-[#B91C1C]]="filterState().category === cat.id"
                    [class.text-[#A8A29E]]="filterState().category !== cat.id"
                  >
                    {{ cat.icon }}
                  </mat-icon>
                  <span class="truncate">{{ cat.name }}</span>
                </span>
                <span
                  class="text-[11px] tabular-nums px-1.5 py-0.5 rounded-md shrink-0"
                  [class.bg-[#FEE2E2]]="filterState().category === cat.id"
                  [class.text-[#991B1B]]="filterState().category === cat.id"
                  [class.bg-[#F7F6F2]]="filterState().category !== cat.id"
                  [class.text-[#78716C]]="filterState().category !== cat.id"
                >
                  {{ categoryCounts()[cat.id] || 0 }}
                </span>
              </button>
            }
          </div>
        }
      </div>

      <!-- 2. Brands Section (Searchable Tactile 2-Column Tiles — No Native Scrollbar) -->
      <div>
        <button
          type="button"
          (click)="toggleSection('brands')"
          class="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-[#FAF9F7]/60 transition-colors cursor-pointer"
          [attr.aria-expanded]="sections().brands"
        >
          <span class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#57534E]">
            <span>Brands</span>
            @if (filterState().brands.length > 0) {
              <span class="bg-[#1C1917] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums leading-none">
                {{ filterState().brands.length }}
              </span>
            }
          </span>
          <mat-icon
            class="text-base text-[#A8A29E] transition-transform duration-200"
            [class.rotate-180]="sections().brands"
          >
            expand_more
          </mat-icon>
        </button>

        @if (sections().brands) {
          <div class="px-3.5 pb-3.5 space-y-2">
            <!-- Inline Brand Search -->
            <div class="relative">
              <mat-icon class="text-sm text-[#A8A29E] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </mat-icon>
              <input
                type="text"
                [value]="brandQuery()"
                (input)="onBrandQueryInput($event)"
                placeholder="Find brand (LG, Voltas...)"
                aria-label="Search brands"
                class="w-full bg-[#FAF9F7] border border-[#E6E2DA] focus:border-[#1C1917] focus:bg-white rounded-lg pl-8 pr-7 py-1.5 text-xs text-[#1C1917] placeholder:text-[#A8A29E] outline-none transition-colors"
              />
              @if (brandQuery()) {
                <button
                  type="button"
                  (click)="brandQuery.set('')"
                  aria-label="Clear brand search"
                  class="absolute right-2 top-1/2 -translate-y-1/2 text-[#A8A29E] hover:text-[#1C1917] cursor-pointer"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              }
            </div>

            <!-- Brand Tile Grid -->
            @if (visibleBrands().length > 0) {
              <div class="grid grid-cols-2 gap-1.5">
                @for (brand of visibleBrands(); track brand) {
                  <button
                    type="button"
                    (click)="toggleBrand(brand)"
                    class="flex items-center justify-between gap-1 px-2.5 py-1.5 rounded-lg border text-xs transition-all cursor-pointer text-left"
                    [class.bg-[#1C1917]]="isBrandSelected(brand)"
                    [class.text-white]="isBrandSelected(brand)"
                    [class.border-[#1C1917]]="isBrandSelected(brand)"
                    [class.font-semibold]="isBrandSelected(brand)"
                    [class.bg-[#FAF9F7]]="!isBrandSelected(brand)"
                    [class.text-[#44403C]]="!isBrandSelected(brand)"
                    [class.border-[#E6E2DA]]="!isBrandSelected(brand)"
                    [class.hover:border-[#C7C1B5]]="!isBrandSelected(brand)"
                    [class.hover:bg-[#F2F0EB]]="!isBrandSelected(brand)"
                    [class.opacity-50]="!isBrandSelected(brand) && (brandCounts()[brand] || 0) === 0"
                  >
                    <span class="flex items-center gap-1 min-w-0">
                      @if (isBrandSelected(brand)) {
                        <mat-icon class="text-xs text-white shrink-0">check</mat-icon>
                      }
                      <span class="truncate">{{ brand }}</span>
                    </span>
                    <span
                      class="text-[10px] tabular-nums shrink-0"
                      [class.text-[#D6D3CD]]="isBrandSelected(brand)"
                      [class.text-[#A8A29E]]="!isBrandSelected(brand)"
                    >
                      {{ brandCounts()[brand] || 0 }}
                    </span>
                  </button>
                }
              </div>
            } @else {
              <p class="text-xs text-[#78716C] text-center py-2">No matching brands</p>
            }
          </div>
        }
      </div>

      <!-- 3. Budget / Price Range Section -->
      <div>
        <button
          type="button"
          (click)="toggleSection('price')"
          class="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-[#FAF9F7]/60 transition-colors cursor-pointer"
          [attr.aria-expanded]="sections().price"
        >
          <span class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#57534E]">
            <span>Price Budget</span>
            @if (!isPriceRange(0, 150000)) {
              <span class="w-1.5 h-1.5 rounded-full bg-[#B91C1C]"></span>
            }
          </span>
          <mat-icon
            class="text-base text-[#A8A29E] transition-transform duration-200"
            [class.rotate-180]="sections().price"
          >
            expand_more
          </mat-icon>
        </button>

        @if (sections().price) {
          <div class="px-3.5 pb-3.5 space-y-1.5">
            @for (opt of priceOptions; track opt.label) {
              <button
                type="button"
                (click)="setPriceRange(opt.min, opt.max)"
                class="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-xs transition-all cursor-pointer tabular-nums"
                [class.bg-[#FEF2F2]]="isPriceRange(opt.min, opt.max)"
                [class.border-[#FECACA]]="isPriceRange(opt.min, opt.max)"
                [class.text-[#991B1B]]="isPriceRange(opt.min, opt.max)"
                [class.font-semibold]="isPriceRange(opt.min, opt.max)"
                [class.bg-white]="!isPriceRange(opt.min, opt.max)"
                [class.border-[#EFECE6]]="!isPriceRange(opt.min, opt.max)"
                [class.text-[#44403C]]="!isPriceRange(opt.min, opt.max)"
                [class.hover:bg-[#FAF9F7]]="!isPriceRange(opt.min, opt.max)"
                [class.hover:border-[#D6D3CD]]="!isPriceRange(opt.min, opt.max)"
              >
                <span>{{ opt.label }}</span>
                @if (isPriceRange(opt.min, opt.max)) {
                  <mat-icon class="text-sm text-[#B91C1C]">check_circle</mat-icon>
                } @else {
                  <span class="w-3.5 h-3.5 rounded-full border border-[#D6D3CD]"></span>
                }
              </button>
            }
          </div>
        }
      </div>

      <!-- 4. Minimum Savings Section -->
      <div>
        <button
          type="button"
          (click)="toggleSection('discount')"
          class="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-[#FAF9F7]/60 transition-colors cursor-pointer"
          [attr.aria-expanded]="sections().discount"
        >
          <span class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#57534E]">
            <span>Showroom Savings</span>
            @if (filterState().minDiscount > 0) {
              <span class="w-1.5 h-1.5 rounded-full bg-[#15803D]"></span>
            }
          </span>
          <mat-icon
            class="text-base text-[#A8A29E] transition-transform duration-200"
            [class.rotate-180]="sections().discount"
          >
            expand_more
          </mat-icon>
        </button>

        @if (sections().discount) {
          <div class="px-3.5 pb-3.5 grid grid-cols-2 gap-1.5">
            @for (disc of discountOptions; track disc.value) {
              <button
                type="button"
                (click)="setMinDiscount(disc.value)"
                class="px-2.5 py-1.5 rounded-lg border text-xs text-center transition-all cursor-pointer tabular-nums"
                [class.bg-[#F0FDF4]]="filterState().minDiscount === disc.value"
                [class.border-[#86EFAC]]="filterState().minDiscount === disc.value"
                [class.text-[#15803D]]="filterState().minDiscount === disc.value"
                [class.font-semibold]="filterState().minDiscount === disc.value"
                [class.bg-[#FAF9F7]]="filterState().minDiscount !== disc.value"
                [class.border-[#E6E2DA]]="filterState().minDiscount !== disc.value"
                [class.text-[#44403C]]="filterState().minDiscount !== disc.value"
                [class.hover:bg-[#F2F0EB]]="filterState().minDiscount !== disc.value"
              >
                {{ disc.label }}
              </button>
            }
          </div>
        }
      </div>

      <!-- 5. Availability & Indore Delivery Toggles -->
      <div>
        <button
          type="button"
          (click)="toggleSection('service')"
          class="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-[#FAF9F7]/60 transition-colors cursor-pointer"
          [attr.aria-expanded]="sections().service"
        >
          <span class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#57534E]">
            <span>Availability &amp; Service</span>
            @if (filterState().inStockOnly || filterState().expressDeliveryOnly) {
              <span class="w-1.5 h-1.5 rounded-full bg-[#15803D]"></span>
            }
          </span>
          <mat-icon
            class="text-base text-[#A8A29E] transition-transform duration-200"
            [class.rotate-180]="sections().service"
          >
            expand_more
          </mat-icon>
        </button>

        @if (sections().service) {
          <div class="px-3.5 pb-3.5 space-y-2">
            <!-- In Stock Switch -->
            <button
              type="button"
              role="switch"
              [attr.aria-checked]="filterState().inStockOnly"
              (click)="toggleInStock()"
              class="w-full flex items-center justify-between gap-2.5 text-left p-2 rounded-lg border border-[#EFECE6] hover:border-[#D6D3CD] bg-[#FAF9F7]/60 transition-colors cursor-pointer"
            >
              <div>
                <span class="block text-xs font-semibold text-[#1C1917]">In Stock Ready</span>
                <span class="block text-[11px] text-[#78716C]">Available at Jawahar Marg</span>
              </div>
              <span
                class="relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-200"
                [class.bg-[#15803D]]="filterState().inStockOnly"
                [class.bg-[#D6D3CD]]="!filterState().inStockOnly"
              >
                <span
                  class="inline-block h-4 w-4 rounded-full bg-white shadow-xs transform transition-transform duration-200 mt-0.5"
                  [class.translate-x-4]="filterState().inStockOnly"
                  [class.translate-x-0.5]="!filterState().inStockOnly"
                ></span>
              </span>
            </button>

            <!-- Express Delivery Switch -->
            <button
              type="button"
              role="switch"
              [attr.aria-checked]="filterState().expressDeliveryOnly"
              (click)="toggleExpressDelivery()"
              class="w-full flex items-center justify-between gap-2.5 text-left p-2 rounded-lg border border-[#EFECE6] hover:border-[#D6D3CD] bg-[#FAF9F7]/60 transition-colors cursor-pointer"
            >
              <div>
                <span class="block text-xs font-semibold text-[#1C1917]">Indore Same-Day</span>
                <span class="block text-[11px] text-[#78716C]">Express doorstep delivery</span>
              </div>
              <span
                class="relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-200"
                [class.bg-[#15803D]]="filterState().expressDeliveryOnly"
                [class.bg-[#D6D3CD]]="!filterState().expressDeliveryOnly"
              >
                <span
                  class="inline-block h-4 w-4 rounded-full bg-white shadow-xs transform transition-transform duration-200 mt-0.5"
                  [class.translate-x-4]="filterState().expressDeliveryOnly"
                  [class.translate-x-0.5]="!filterState().expressDeliveryOnly"
                ></span>
              </span>
            </button>
          </div>
        }
      </div>

      <!-- 6. Showroom Advisor Help Micro-Card -->
      <div class="p-3 bg-[#FAF9F7]">
        <div class="bg-[#1C1917] text-white rounded-lg p-3 space-y-2">
          <div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#D6D3CD]">
            <mat-icon class="text-xs text-[#F59E0B]">storefront</mat-icon>
            <span>Jawahar Marg Showroom</span>
          </div>
          <p class="font-display text-xs font-bold leading-snug text-white">
            Confused between models or tonnage?
          </p>
          <p class="text-[11px] text-[#A8A29E] leading-relaxed">
            Chat with our Indore store specialist for live best quotes &amp; old appliance exchange value.
          </p>
          <a
            [href]="advisorWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center gap-1.5 bg-[#15803D] hover:bg-[#166534] text-white font-medium text-xs py-1.5 px-3 rounded-lg transition-colors"
          >
            <svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.55 0 8.25 3.7 8.25 8.24 0 2.2-.86 4.28-2.42 5.83a8.21 8.21 0 0 1-5.83 2.42c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3Z"/>
            </svg>
            <span>Ask Store Advisor</span>
          </a>
        </div>
      </div>

    </aside>
  `
})
export class ProductFilterComponent {
  private readonly productService = inject(ProductService);
  private readonly enquiryService = inject(EnquiryService);

  readonly filterState = this.productService.filterState;
  readonly categories = this.productService.categories;
  readonly brandNames = this.productService.brandNames;
  readonly totalProductCount = this.productService.totalProductCount;
  readonly categoryCounts = this.productService.categoryCounts;
  readonly brandCounts = this.productService.brandCounts;
  readonly activeFilterCount = this.productService.activeFilterCount;
  readonly filteredCount = computed(() => this.productService.filteredProducts().length);

  readonly brandQuery = signal('');

  readonly sections = signal({
    categories: true,
    brands: true,
    price: true,
    discount: true,
    service: true
  });

  readonly visibleBrands = computed(() => {
    const q = this.brandQuery().trim().toLowerCase();
    const counts = this.brandCounts();
    const list = this.brandNames().filter((b) => !q || b.toLowerCase().includes(q));
    return [...list].sort((a, b) => {
      const ca = counts[a] || 0;
      const cb = counts[b] || 0;
      if (ca > 0 && cb === 0) return -1;
      if (ca === 0 && cb > 0) return 1;
      return a.localeCompare(b);
    });
  });

  readonly priceOptions: PriceOption[] = [
    { label: 'Any Budget', min: 0, max: 150000 },
    { label: 'Under ₹15,000', min: 0, max: 15000 },
    { label: '₹15,000 – ₹30,000', min: 15000, max: 30000 },
    { label: '₹30,000 – ₹50,000', min: 30000, max: 50000 },
    { label: 'Above ₹50,000', min: 50000, max: 150000 }
  ];

  readonly discountOptions: DiscountOption[] = [
    { label: 'All Deals', value: 0 },
    { label: '20%+ Off', value: 20 },
    { label: '30%+ Off', value: 30 },
    { label: '40%+ Off', value: 40 }
  ];

  readonly advisorWhatsAppUrl = this.enquiryService.getGeneralWhatsAppUrl(
    'Hello Anil Appliances, Indore! I need expert guidance choosing the right home appliance model and best showroom deal at 170 Jawahar Marg.'
  );

  readonly filterApplied = output<void>();

  toggleSection(key: 'categories' | 'brands' | 'price' | 'discount' | 'service') {
    this.sections.update((curr) => ({
      ...curr,
      [key]: !curr[key]
    }));
  }

  onBrandQueryInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.brandQuery.set(target.value);
  }

  isBrandSelected(brand: string): boolean {
    return this.filterState().brands.includes(brand);
  }

  onCategoryChange(categoryId: string) {
    this.productService.selectedCategory.set(categoryId);
    this.productService.updateFilter({ category: categoryId });
    this.filterApplied.emit();
  }

  toggleBrand(brand: string) {
    this.productService.toggleBrandFilter(brand);
    this.filterApplied.emit();
  }

  setPriceRange(min: number, max: number) {
    this.productService.updateFilter({ priceRange: [min, max] });
    this.filterApplied.emit();
  }

  isPriceRange(min: number, max: number): boolean {
    const r = this.filterState().priceRange;
    return r[0] === min && r[1] === max;
  }

  setMinDiscount(val: number) {
    this.productService.updateFilter({ minDiscount: val });
    this.filterApplied.emit();
  }

  toggleInStock() {
    this.productService.updateFilter({
      inStockOnly: !this.filterState().inStockOnly
    });
    this.filterApplied.emit();
  }

  toggleExpressDelivery() {
    this.productService.updateFilter({
      expressDeliveryOnly: !this.filterState().expressDeliveryOnly
    });
    this.filterApplied.emit();
  }

  resetAllFilters() {
    this.brandQuery.set('');
    this.productService.resetFilters();
    this.filterApplied.emit();
  }
}
