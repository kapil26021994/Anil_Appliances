import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ProductFilterComponent } from '../../shared/components/product-filter/product-filter';
import { ProductGridComponent } from '../../shared/components/product-grid/product-grid';
import { MobileFilterSheetComponent } from '../../shared/components/mobile-filter-sheet/mobile-filter-sheet';
import { ProductService } from '../../core/services/product.service';
import { EnquiryService } from '../../core/services/enquiry.service';

@Component({
  selector: 'app-catalogue',
  imports: [RouterLink, MatIconModule, ProductFilterComponent, ProductGridComponent, MobileFilterSheetComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8 2xl:px-10 pt-0 pb-6 lg:py-5 space-y-3 lg:space-y-5">

      <!-- Desktop Only Editorial Category Header & Breadcrumb -->
      <section class="hidden lg:block bg-white rounded-xl border border-[#E6E2DA] overflow-hidden shadow-xs">
        <!-- Top Utility Strip: Breadcrumb + Showroom Guarantees -->
        <div class="px-5 py-2 bg-[#FAF9F7] border-b border-[#EFECE6] flex flex-wrap items-center justify-between gap-2 text-xs">
          <nav class="flex items-center gap-1.5 text-[#78716C] overflow-x-auto whitespace-nowrap" aria-label="Breadcrumb">
            <a routerLink="/" class="hover:text-[#B91C1C] inline-flex items-center gap-1 transition-colors font-medium">
              <mat-icon class="text-sm">home</mat-icon>
              <span>Home</span>
            </a>
            <mat-icon class="text-sm text-[#D6D3CD]">chevron_right</mat-icon>
            <button
              type="button"
              (click)="removeCategoryFilter()"
              class="hover:text-[#B91C1C] transition-colors cursor-pointer"
              [class.text-[#1C1917]]="!currentCategory()"
              [class.font-semibold]="!currentCategory()"
            >
              Appliances Catalogue
            </button>
            @if (currentCategory()) {
              <mat-icon class="text-sm text-[#D6D3CD]">chevron_right</mat-icon>
              <span class="text-[#B91C1C] font-semibold">{{ currentCategory()?.name }}</span>
            }
          </nav>

          <div class="flex items-center gap-3.5 text-[11px] font-medium text-[#57534E]">
            <span class="inline-flex items-center gap-1">
              <mat-icon class="text-sm text-[#15803D]">verified</mat-icon>
              <span>Authorized Dealer</span>
            </span>
            <span class="text-[#D6D3CD]">·</span>
            <span class="inline-flex items-center gap-1">
              <mat-icon class="text-sm text-[#B91C1C]">local_shipping</mat-icon>
              <span>Same-Day Indore Delivery</span>
            </span>
            <span class="text-[#D6D3CD]">·</span>
            <span class="inline-flex items-center gap-1">
              <mat-icon class="text-sm text-[#1C1917]">credit_score</mat-icon>
              <span>0% Down Payment EMI</span>
            </span>
          </div>
        </div>

        <!-- Main Title Row -->
        <div class="px-5 py-4 flex items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <div class="w-11 h-11 rounded-xl bg-[#FEF2F2] border border-[#FECACA]/70 text-[#B91C1C] flex items-center justify-center shrink-0">
              <mat-icon class="text-xl">{{ currentCategory()?.icon || 'grid_view' }}</mat-icon>
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h1 class="font-display text-xl font-bold text-[#1C1917] tracking-tight">
                  {{ currentCategory()?.name || 'All Home Appliances' }}
                </h1>
                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F7F6F2] text-[#57534E] border border-[#E6E2DA] tabular-nums">
                  {{ filteredProducts().length }} {{ filteredProducts().length === 1 ? 'Model' : 'Models' }}
                </span>
              </div>
              <p class="text-xs text-[#78716C] mt-0.5 max-w-2xl leading-relaxed">
                {{ currentCategory()?.description || 'Explore authorized appliances from top national brands with exclusive Jawahar Marg showroom pricing, exchange bonus & same-day Indore delivery.' }}
              </p>
            </div>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <a
              [href]="showroomQuoteUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 bg-[#FAF9F7] hover:bg-[#F2F0EB] text-[#1C1917] border border-[#D6D3CD] font-medium text-xs px-3.5 py-2 rounded-lg transition-colors"
            >
              <mat-icon class="text-sm text-[#15803D]">support_agent</mat-icon>
              <span>Ask Showroom Quote</span>
            </a>
          </div>
        </div>

        <!-- Conditional Active Filters Strip (only shown when filters are active) -->
        @if (hasActiveFilters()) {
          <div class="px-5 py-2 bg-[#FAF9F7]/70 border-t border-[#EFECE6] flex items-center gap-2 flex-wrap text-xs">
            <span class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] mr-1">Applied:</span>

            @if (filterState().category !== 'all') {
              <span class="inline-flex items-center gap-1 bg-[#FEF2F2] text-[#991B1B] pl-2 pr-1 py-0.5 rounded-md border border-[#FECACA] text-[11px] font-medium">
                <span>{{ currentCategory()?.name || filterState().category }}</span>
                <button
                  type="button"
                  (click)="removeCategoryFilter()"
                  class="p-0.5 rounded hover:bg-[#FEE2E2] text-[#991B1B] cursor-pointer transition-colors"
                  aria-label="Remove category filter"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              </span>
            }

            @for (brand of filterState().brands; track brand) {
              <span class="inline-flex items-center gap-1 bg-[#1C1917] text-white pl-2 pr-1 py-0.5 rounded-md text-[11px] font-medium">
                <span>{{ brand }}</span>
                <button
                  type="button"
                  (click)="productService.toggleBrandFilter(brand)"
                  class="p-0.5 rounded hover:bg-white/15 text-white cursor-pointer transition-colors"
                  [attr.aria-label]="'Remove ' + brand + ' filter'"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              </span>
            }

            @if (hasCustomPriceRange()) {
              <span class="inline-flex items-center gap-1 bg-white text-[#1C1917] pl-2 pr-1 py-0.5 rounded-md border border-[#D6D3CD] text-[11px] font-medium tabular-nums">
                <span>{{ priceRangeLabel() }}</span>
                <button
                  type="button"
                  (click)="removePriceFilter()"
                  class="p-0.5 rounded hover:bg-[#F2F0EB] text-[#57534E] cursor-pointer transition-colors"
                  aria-label="Remove price range filter"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              </span>
            }

            @if (filterState().minDiscount > 0) {
              <span class="inline-flex items-center gap-1 bg-[#F0FDF4] text-[#15803D] pl-2 pr-1 py-0.5 rounded-md border border-[#BBF7D0] text-[11px] font-medium">
                <span>{{ filterState().minDiscount }}%+ Off</span>
                <button
                  type="button"
                  (click)="productService.updateFilter({ minDiscount: 0 })"
                  class="p-0.5 rounded hover:bg-[#DCFCE7] text-[#15803D] cursor-pointer transition-colors"
                  aria-label="Remove discount filter"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              </span>
            }

            @if (filterState().inStockOnly) {
              <span class="inline-flex items-center gap-1 bg-white text-[#1C1917] pl-2 pr-1 py-0.5 rounded-md border border-[#D6D3CD] text-[11px] font-medium">
                <span>In Stock Only</span>
                <button
                  type="button"
                  (click)="productService.updateFilter({ inStockOnly: false })"
                  class="p-0.5 rounded hover:bg-[#F2F0EB] text-[#57534E] cursor-pointer transition-colors"
                  aria-label="Remove in stock filter"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              </span>
            }

            @if (filterState().expressDeliveryOnly) {
              <span class="inline-flex items-center gap-1 bg-white text-[#1C1917] pl-2 pr-1 py-0.5 rounded-md border border-[#D6D3CD] text-[11px] font-medium">
                <span>Same-Day Indore</span>
                <button
                  type="button"
                  (click)="productService.updateFilter({ expressDeliveryOnly: false })"
                  class="p-0.5 rounded hover:bg-[#F2F0EB] text-[#57534E] cursor-pointer transition-colors"
                  aria-label="Remove same-day delivery filter"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              </span>
            }

            @if (filterState().searchQuery) {
              <span class="inline-flex items-center gap-1 bg-white text-[#1C1917] pl-2 pr-1 py-0.5 rounded-md border border-[#D6D3CD] text-[11px] font-medium">
                <span>"{{ filterState().searchQuery }}"</span>
                <button
                  type="button"
                  (click)="removeSearchQuery()"
                  class="p-0.5 rounded hover:bg-[#F2F0EB] text-[#57534E] cursor-pointer transition-colors"
                  aria-label="Remove search filter"
                >
                  <mat-icon class="text-xs">close</mat-icon>
                </button>
              </span>
            }

            <button
              type="button"
              (click)="productService.resetFilters()"
              class="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-[#B91C1C] hover:text-[#991B1B] hover:underline cursor-pointer"
            >
              <mat-icon class="text-xs">restart_alt</mat-icon>
              <span>Reset All</span>
            </button>
          </div>
        }
      </section>

      <!-- Mobile Only: Flipkart-Style Single-Line Horizontal Filter & Sort Bar -->
      <div class="lg:hidden -mx-3 sm:-mx-6 bg-white border-b border-[#E6E2DA] shadow-2xs sticky top-[120px] sm:top-[98px] z-20">
        <div class="px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">

          <!-- Filter Drawer Trigger -->
          <button
            type="button"
            (click)="isMobileFilterOpen.set(true)"
            class="h-7 px-2.5 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap cursor-pointer transition-colors"
            [class.bg-[#1C1917]]="extraFilterCount() > 0"
            [class.text-white]="extraFilterCount() > 0"
            [class.border-[#1C1917]]="extraFilterCount() > 0"
            [class.bg-[#FAF9F7]]="extraFilterCount() === 0"
            [class.text-[#1C1917]]="extraFilterCount() === 0"
            [class.border-[#D6D3CD]]="extraFilterCount() === 0"
          >
            <mat-icon class="text-xs">tune</mat-icon>
            <span>Filters</span>
            @if (activeFilterCount() > 0) {
              <span
                class="text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums leading-none"
                [class.bg-[#B91C1C]]="extraFilterCount() === 0"
                [class.text-white]="extraFilterCount() === 0"
                [class.bg-white]="extraFilterCount() > 0"
                [class.text-[#1C1917]]="extraFilterCount() > 0"
              >
                {{ activeFilterCount() }}
              </span>
            }
          </button>

          <!-- Compact Sort Dropdown -->
          <select
            aria-label="Sort appliances"
            [value]="filterState().sortBy"
            (change)="onMobileSortChange($event)"
            class="h-7 px-2 rounded-md border text-[11px] font-medium shrink-0 outline-none cursor-pointer transition-colors"
            [class.bg-[#1C1917]]="filterState().sortBy !== 'popularity'"
            [class.text-white]="filterState().sortBy !== 'popularity'"
            [class.border-[#1C1917]]="filterState().sortBy !== 'popularity'"
            [class.bg-[#FAF9F7]]="filterState().sortBy === 'popularity'"
            [class.text-[#1C1917]]="filterState().sortBy === 'popularity'"
            [class.border-[#D6D3CD]]="filterState().sortBy === 'popularity'"
          >
            <option value="popularity" class="text-[#1C1917] bg-white">Sort: Popular</option>
            <option value="price-asc" class="text-[#1C1917] bg-white">Price: Low–High</option>
            <option value="price-desc" class="text-[#1C1917] bg-white">Price: High–Low</option>
            <option value="rating" class="text-[#1C1917] bg-white">Top Rated</option>
            <option value="discount" class="text-[#1C1917] bg-white">Max Savings</option>
          </select>

          <!-- Grid / List Layout Toggle -->
          <button
            type="button"
            (click)="toggleLayoutMode()"
            class="h-7 px-2 rounded-md border border-[#D6D3CD] bg-[#FAF9F7] text-[#1C1917] text-[11px] font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap cursor-pointer"
            [attr.aria-label]="layoutMode() === 'grid' ? 'Switch to list view' : 'Switch to grid view'"
          >
            <mat-icon class="text-xs">{{ layoutMode() === 'grid' ? 'view_list' : 'grid_view' }}</mat-icon>
            <span>{{ layoutMode() === 'grid' ? 'List' : 'Grid' }}</span>
          </button>

          <!-- Divider -->
          <span class="h-4 w-px bg-[#E6E2DA] shrink-0 mx-0.5"></span>

          <!-- Dynamic Category-Aware Brand Filter Chips -->
          @for (brand of mobileBrandOptions(); track brand) {
            <button
              type="button"
              (click)="productService.toggleBrandFilter(brand)"
              class="h-7 px-2.5 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap cursor-pointer transition-colors"
              [class.bg-[#1C1917]]="isBrandSelected(brand)"
              [class.text-white]="isBrandSelected(brand)"
              [class.border-[#1C1917]]="isBrandSelected(brand)"
              [class.bg-white]="!isBrandSelected(brand)"
              [class.text-[#44403C]]="!isBrandSelected(brand)"
              [class.border-[#D6D3CD]]="!isBrandSelected(brand)"
            >
              <span>{{ brand }}</span>
            </button>
          }

          <!-- Quick Budget Chips -->
          <button
            type="button"
            (click)="togglePricePreset(0, 30000)"
            class="h-7 px-2.5 rounded-md border text-[11px] font-medium inline-flex items-center shrink-0 whitespace-nowrap cursor-pointer transition-colors"
            [class.bg-[#FEF2F2]]="isPriceRange(0, 30000)"
            [class.text-[#991B1B]]="isPriceRange(0, 30000)"
            [class.border-[#FECACA]]="isPriceRange(0, 30000)"
            [class.bg-white]="!isPriceRange(0, 30000)"
            [class.text-[#44403C]]="!isPriceRange(0, 30000)"
            [class.border-[#D6D3CD]]="!isPriceRange(0, 30000)"
          >
            Under ₹30k
          </button>

          <button
            type="button"
            (click)="togglePricePreset(30000, 50000)"
            class="h-7 px-2.5 rounded-md border text-[11px] font-medium inline-flex items-center shrink-0 whitespace-nowrap cursor-pointer transition-colors"
            [class.bg-[#FEF2F2]]="isPriceRange(30000, 50000)"
            [class.text-[#991B1B]]="isPriceRange(30000, 50000)"
            [class.border-[#FECACA]]="isPriceRange(30000, 50000)"
            [class.bg-white]="!isPriceRange(30000, 50000)"
            [class.text-[#44403C]]="!isPriceRange(30000, 50000)"
            [class.border-[#D6D3CD]]="!isPriceRange(30000, 50000)"
          >
            ₹30k–₹50k
          </button>

          <!-- Discount Quick Filter Chip -->
          <button
            type="button"
            (click)="toggleDiscountPreset(30)"
            class="h-7 px-2.5 rounded-md border text-[11px] font-medium inline-flex items-center shrink-0 whitespace-nowrap cursor-pointer transition-colors"
            [class.bg-[#F0FDF4]]="filterState().minDiscount >= 30"
            [class.text-[#15803D]]="filterState().minDiscount >= 30"
            [class.border-[#86EFAC]]="filterState().minDiscount >= 30"
            [class.bg-white]="filterState().minDiscount < 30"
            [class.text-[#44403C]]="filterState().minDiscount < 30"
            [class.border-[#D6D3CD]]="filterState().minDiscount < 30"
          >
            30%+ Off
          </button>

          <!-- Express Delivery Chip -->
          <button
            type="button"
            (click)="toggleExpressDelivery()"
            class="h-7 px-2.5 rounded-md border text-[11px] font-medium inline-flex items-center shrink-0 whitespace-nowrap cursor-pointer transition-colors"
            [class.bg-[#F0FDF4]]="filterState().expressDeliveryOnly"
            [class.text-[#15803D]]="filterState().expressDeliveryOnly"
            [class.border-[#86EFAC]]="filterState().expressDeliveryOnly"
            [class.bg-white]="!filterState().expressDeliveryOnly"
            [class.text-[#44403C]]="!filterState().expressDeliveryOnly"
            [class.border-[#D6D3CD]]="!filterState().expressDeliveryOnly"
          >
            Same-Day
          </button>

          <!-- In Stock Chip -->
          <button
            type="button"
            (click)="toggleInStock()"
            class="h-7 px-2.5 rounded-md border text-[11px] font-medium inline-flex items-center shrink-0 whitespace-nowrap cursor-pointer transition-colors"
            [class.bg-[#F0FDF4]]="filterState().inStockOnly"
            [class.text-[#15803D]]="filterState().inStockOnly"
            [class.border-[#86EFAC]]="filterState().inStockOnly"
            [class.bg-white]="!filterState().inStockOnly"
            [class.text-[#44403C]]="!filterState().inStockOnly"
            [class.border-[#D6D3CD]]="!filterState().inStockOnly"
          >
            In Stock
          </button>

          @if (extraFilterCount() > 0) {
            <button
              type="button"
              (click)="clearExtraFilters()"
              class="h-7 px-2.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] text-[11px] font-medium inline-flex items-center gap-0.5 shrink-0 whitespace-nowrap cursor-pointer"
            >
              <mat-icon class="text-xs">close</mat-icon>
              <span>Clear</span>
            </button>
          }

        </div>
      </div>

      <!-- Main Layout: Fixed-Track Responsive Filter Sidebar + Fluid Product Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-[265px_minmax(0,1fr)] xl:grid-cols-[285px_minmax(0,1fr)] 2xl:grid-cols-[300px_minmax(0,1fr)] gap-5 xl:gap-6 items-start">

        <div class="hidden lg:block sticky top-[114px] max-h-[calc(100vh-8rem)] overflow-y-auto filter-scroll rounded-xl">
          <app-product-filter></app-product-filter>
        </div>

        <div class="min-w-0">
          <app-product-grid
            [products]="filteredProducts()"
            [(layoutMode)]="layoutMode"
          ></app-product-grid>
        </div>

      </div>

      <!-- Mobile Only: Flipkart-Style Full-Screen Split-Pane Filter Sheet -->
      @if (isMobileFilterOpen()) {
        <app-mobile-filter-sheet (closed)="isMobileFilterOpen.set(false)"></app-mobile-filter-sheet>
      }

    </div>
  `
})
export class CataloguePageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  readonly productService = inject(ProductService);
  private readonly enquiryService = inject(EnquiryService);

  readonly isMobileFilterOpen = signal(false);
  readonly layoutMode = signal<'grid' | 'list'>('grid');

  readonly filterState = this.productService.filterState;
  readonly filteredProducts = this.productService.filteredProducts;
  readonly activeFilterCount = this.productService.activeFilterCount;

  readonly extraFilterCount = computed(() => {
    const s = this.filterState();
    let count = s.brands.length;
    if (s.priceRange[0] !== 0 || s.priceRange[1] !== 150000) count++;
    if (s.minDiscount > 0) count++;
    if (s.inStockOnly) count++;
    if (s.expressDeliveryOnly) count++;
    if (s.searchQuery.trim() !== '') count++;
    return count;
  });

  readonly mobileBrandOptions = computed(() => {
    const counts = this.productService.brandCounts();
    return this.productService.brandNames().filter((b) => (counts[b] || 0) > 0);
  });

  readonly currentCategory = computed(() => {
    const catId = this.filterState().category;
    if (!catId || catId === 'all') return undefined;
    return this.productService.getCategoryById(catId);
  });

  readonly hasCustomPriceRange = computed(() => {
    const r = this.filterState().priceRange;
    return r[0] !== 0 || r[1] !== 150000;
  });

  readonly priceRangeLabel = computed(() => {
    const [min, max] = this.filterState().priceRange;
    if (min === 0 && max < 150000) return `Under ₹${max.toLocaleString('en-IN')}`;
    if (min > 0 && max >= 150000) return `Above ₹${min.toLocaleString('en-IN')}`;
    return `₹${min.toLocaleString('en-IN')} – ₹${max.toLocaleString('en-IN')}`;
  });

  readonly hasActiveFilters = computed(() => this.activeFilterCount() > 0);

  readonly showroomQuoteUrl = computed(() => {
    const cat = this.currentCategory();
    const note = cat
      ? `Hello Anil Appliances, Indore! I am browsing ${cat.name} on your website and would like to know the best in-store prices and exchange offers at 170 Jawahar Marg.`
      : undefined;
    return this.enquiryService.getGeneralWhatsAppUrl(note);
  });

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const updates: {
        category?: string;
        brands?: string[];
        searchQuery?: string;
        minDiscount?: number;
      } = {};
      if (params['category']) {
        updates.category = params['category'];
        this.productService.selectedCategory.set(params['category']);
      }
      if (params['brand']) {
        updates.brands = [params['brand']];
      }
      if (params['q']) {
        updates.searchQuery = params['q'];
      }
      if (params['minDiscount']) {
        updates.minDiscount = Number(params['minDiscount']);
      }
      if (Object.keys(updates).length > 0) {
        this.productService.updateFilter(updates);
      }
    });
  }

  onMobileSortChange(event: Event) {
    const sortBy = (event.target as HTMLSelectElement).value as
      | 'popularity'
      | 'price-asc'
      | 'price-desc'
      | 'rating'
      | 'discount';
    this.productService.updateFilter({ sortBy });
  }

  toggleLayoutMode() {
    this.layoutMode.update((mode) => (mode === 'grid' ? 'list' : 'grid'));
  }

  isBrandSelected(brand: string): boolean {
    return this.filterState().brands.includes(brand);
  }

  isPriceRange(min: number, max: number): boolean {
    const r = this.filterState().priceRange;
    return r[0] === min && r[1] === max;
  }

  togglePricePreset(min: number, max: number) {
    if (this.isPriceRange(min, max)) {
      this.removePriceFilter();
    } else {
      this.productService.updateFilter({ priceRange: [min, max] });
    }
  }

  toggleDiscountPreset(discount: number) {
    const current = this.filterState().minDiscount;
    this.productService.updateFilter({
      minDiscount: current >= discount ? 0 : discount
    });
  }

  toggleInStock() {
    this.productService.updateFilter({
      inStockOnly: !this.filterState().inStockOnly
    });
  }

  toggleExpressDelivery() {
    this.productService.updateFilter({
      expressDeliveryOnly: !this.filterState().expressDeliveryOnly
    });
  }

  clearExtraFilters() {
    this.productService.updateFilter({
      brands: [],
      priceRange: [0, 150000],
      minDiscount: 0,
      inStockOnly: false,
      expressDeliveryOnly: false,
      searchQuery: ''
    });
    this.productService.globalSearchQuery.set('');
  }

  removeCategoryFilter() {
    this.productService.selectedCategory.set('all');
    this.productService.updateFilter({ category: 'all' });
  }

  removePriceFilter() {
    this.productService.updateFilter({ priceRange: [0, 150000] });
  }

  removeSearchQuery() {
    this.productService.updateFilter({ searchQuery: '' });
    this.productService.globalSearchQuery.set('');
  }
}
