import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FilterState } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';

type FilterTab = 'sort' | 'category' | 'brand' | 'price' | 'discount' | 'availability';
type SortOption = 'popularity' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

interface RailTab {
  id: FilterTab;
  label: string;
}

@Component({
  selector: 'app-mobile-filter-sheet',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="lg:hidden fixed inset-0 h-dvh z-50 bg-white flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Filter Products"
    >
      <!-- Top Bar (Clean Single Header — Flipkart Style) -->
      <header class="px-3 py-2.5 border-b border-[#E6E2DA] flex items-center justify-between bg-white shrink-0">
        <div class="flex items-center gap-2.5">
          <button
            type="button"
            (click)="closed.emit()"
            class="w-8 h-8 rounded-full hover:bg-[#F7F6F2] text-[#1C1917] flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Close filters"
          >
            <mat-icon class="text-lg">arrow_back</mat-icon>
          </button>
          <span class="font-display text-sm font-bold text-[#1C1917]">Filters</span>
        </div>

        <button
          type="button"
          (click)="clearAll()"
          [disabled]="draftActiveFilterCount() === 0 && draftState().sortBy === 'popularity'"
          class="text-xs font-semibold px-2.5 py-1 rounded-md cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-default"
          [class.text-[#B91C1C]]="draftActiveFilterCount() > 0 || draftState().sortBy !== 'popularity'"
          [class.hover:bg-[#FEF2F2]]="draftActiveFilterCount() > 0 || draftState().sortBy !== 'popularity'"
          [class.text-[#78716C]]="draftActiveFilterCount() === 0 && draftState().sortBy === 'popularity'"
        >
          Clear All
        </button>
      </header>

      <!-- Main Split-Pane Body -->
      <div class="flex-1 flex min-h-0 overflow-hidden">

        <!-- Left Navigation Rail -->
        <nav
          class="w-[36%] max-w-[144px] bg-[#F7F6F2] border-r border-[#E6E2DA] overflow-y-auto no-scrollbar shrink-0"
          aria-label="Filter categories"
        >
          @for (tab of railTabs; track tab.id) {
            <button
              type="button"
              (click)="activeTab.set(tab.id)"
              class="w-full px-3 py-3 text-left text-xs border-b border-[#EFECE6]/80 border-l-[3px] flex items-center justify-between gap-1.5 transition-colors cursor-pointer"
              [class.bg-white]="activeTab() === tab.id"
              [class.text-[#B91C1C]]="activeTab() === tab.id"
              [class.font-semibold]="activeTab() === tab.id"
              [class.border-l-[#B91C1C]]="activeTab() === tab.id"
              [class.text-[#44403C]]="activeTab() !== tab.id"
              [class.font-medium]="activeTab() !== tab.id"
              [class.border-l-transparent]="activeTab() !== tab.id"
            >
              <span class="leading-snug">{{ tab.label }}</span>
              @if (hasTabFilter(tab.id)) {
                <span class="w-1.5 h-1.5 rounded-full bg-[#B91C1C] shrink-0"></span>
              }
            </button>
          }
        </nav>

        <!-- Right Option Checklist Pane -->
        <div class="flex-1 bg-white overflow-y-auto filter-scroll p-3">

          @switch (activeTab()) {
            @case ('sort') {
              <div class="space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] px-1 pb-1.5">
                  Sort Appliances
                </p>
                @for (opt of sortOptions; track opt.value) {
                  <button
                    type="button"
                    (click)="setSort(opt.value)"
                    class="w-full flex items-center justify-between gap-2 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer transition-colors"
                    [class.bg-[#FEF2F2]]="draftState().sortBy === opt.value"
                    [class.text-[#991B1B]]="draftState().sortBy === opt.value"
                    [class.font-semibold]="draftState().sortBy === opt.value"
                    [class.text-[#1C1917]]="draftState().sortBy !== opt.value"
                    [class.hover:bg-[#FAF9F7]]="draftState().sortBy !== opt.value"
                  >
                    <span class="flex items-center gap-2.5">
                      <span
                        class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                        [class.border-[#B91C1C]]="draftState().sortBy === opt.value"
                        [class.border-[#C7C1B5]]="draftState().sortBy !== opt.value"
                      >
                        @if (draftState().sortBy === opt.value) {
                          <span class="w-2 h-2 rounded-full bg-[#B91C1C]"></span>
                        }
                      </span>
                      <span>{{ opt.label }}</span>
                    </span>
                  </button>
                }
              </div>
            }

            @case ('category') {
              <div class="space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] px-1 pb-1.5">
                  Select Category
                </p>
                <button
                  type="button"
                  (click)="setCategory('all')"
                  class="w-full flex items-center justify-between gap-2 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer transition-colors"
                  [class.bg-[#FEF2F2]]="draftState().category === 'all'"
                  [class.text-[#991B1B]]="draftState().category === 'all'"
                  [class.font-semibold]="draftState().category === 'all'"
                  [class.text-[#1C1917]]="draftState().category !== 'all'"
                >
                  <span class="flex items-center gap-2.5 min-w-0">
                    <span
                      class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                      [class.border-[#B91C1C]]="draftState().category === 'all'"
                      [class.border-[#C7C1B5]]="draftState().category !== 'all'"
                    >
                      @if (draftState().category === 'all') {
                        <span class="w-2 h-2 rounded-full bg-[#B91C1C]"></span>
                      }
                    </span>
                    <span class="truncate">All Appliances</span>
                  </span>
                  <span class="text-[11px] text-[#78716C] tabular-nums shrink-0">{{ totalProductCount() }}</span>
                </button>

                @for (cat of categories(); track cat.id) {
                  <button
                    type="button"
                    (click)="setCategory(cat.id)"
                    class="w-full flex items-center justify-between gap-2 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer transition-colors"
                    [class.bg-[#FEF2F2]]="draftState().category === cat.id"
                    [class.text-[#991B1B]]="draftState().category === cat.id"
                    [class.font-semibold]="draftState().category === cat.id"
                    [class.text-[#1C1917]]="draftState().category !== cat.id"
                  >
                    <span class="flex items-center gap-2.5 min-w-0">
                      <span
                        class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                        [class.border-[#B91C1C]]="draftState().category === cat.id"
                        [class.border-[#C7C1B5]]="draftState().category !== cat.id"
                      >
                        @if (draftState().category === cat.id) {
                          <span class="w-2 h-2 rounded-full bg-[#B91C1C]"></span>
                        }
                      </span>
                      <span class="truncate">{{ cat.name }}</span>
                    </span>
                    <span class="text-[11px] text-[#78716C] tabular-nums shrink-0">{{ categoryCounts()[cat.id] || 0 }}</span>
                  </button>
                }
              </div>
            }

            @case ('brand') {
              <div class="space-y-2">
                <!-- Inline Search -->
                <div class="relative">
                  <mat-icon class="text-sm text-[#A8A29E] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    search
                  </mat-icon>
                  <input
                    type="text"
                    [value]="brandQuery()"
                    (input)="onBrandQueryInput($event)"
                    placeholder="Search brand..."
                    aria-label="Search brands"
                    class="w-full bg-[#FAF9F7] border border-[#E6E2DA] focus:border-[#1C1917] focus:bg-white rounded-lg pl-8 pr-7 py-1.5 text-xs text-[#1C1917] placeholder:text-[#A8A29E] outline-none"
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

                <!-- Brand Checkbox Checklist -->
                @if (visibleBrands().length > 0) {
                  <div class="space-y-0.5">
                    @for (brand of visibleBrands(); track brand) {
                      <button
                        type="button"
                        (click)="toggleBrand(brand)"
                        class="w-full flex items-center justify-between gap-2 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer transition-colors hover:bg-[#FAF9F7]"
                        [class.opacity-45]="!isBrandSelected(brand) && (draftBrandCounts()[brand] || 0) === 0"
                      >
                        <span class="flex items-center gap-2.5 min-w-0">
                          <span
                            class="w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors"
                            [class.bg-[#B91C1C]]="isBrandSelected(brand)"
                            [class.border-[#B91C1C]]="isBrandSelected(brand)"
                            [class.text-white]="isBrandSelected(brand)"
                            [class.bg-white]="!isBrandSelected(brand)"
                            [class.border-[#C7C1B5]]="!isBrandSelected(brand)"
                          >
                            @if (isBrandSelected(brand)) {
                              <mat-icon class="text-xs">check</mat-icon>
                            }
                          </span>
                          <span
                            class="truncate"
                            [class.font-semibold]="isBrandSelected(brand)"
                            [class.text-[#1C1917]]="isBrandSelected(brand)"
                            [class.text-[#44403C]]="!isBrandSelected(brand)"
                          >
                            {{ brand }}
                          </span>
                        </span>
                        <span class="text-[11px] text-[#78716C] tabular-nums shrink-0">{{ draftBrandCounts()[brand] || 0 }}</span>
                      </button>
                    }
                  </div>
                } @else {
                  <p class="text-xs text-[#78716C] text-center py-6">No matching brands</p>
                }
              </div>
            }

            @case ('price') {
              <div class="space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] px-1 pb-1.5">
                  Price Budget
                </p>
                @for (opt of priceOptions; track opt.label) {
                  <button
                    type="button"
                    (click)="setPriceRange(opt.min, opt.max)"
                    class="w-full flex items-center justify-between gap-2 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer tabular-nums transition-colors"
                    [class.bg-[#FEF2F2]]="isPriceRange(opt.min, opt.max)"
                    [class.text-[#991B1B]]="isPriceRange(opt.min, opt.max)"
                    [class.font-semibold]="isPriceRange(opt.min, opt.max)"
                    [class.text-[#1C1917]]="!isPriceRange(opt.min, opt.max)"
                    [class.hover:bg-[#FAF9F7]]="!isPriceRange(opt.min, opt.max)"
                  >
                    <span class="flex items-center gap-2.5">
                      <span
                        class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                        [class.border-[#B91C1C]]="isPriceRange(opt.min, opt.max)"
                        [class.border-[#C7C1B5]]="!isPriceRange(opt.min, opt.max)"
                      >
                        @if (isPriceRange(opt.min, opt.max)) {
                          <span class="w-2 h-2 rounded-full bg-[#B91C1C]"></span>
                        }
                      </span>
                      <span>{{ opt.label }}</span>
                    </span>
                  </button>
                }
              </div>
            }

            @case ('discount') {
              <div class="space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] px-1 pb-1.5">
                  Minimum Discount
                </p>
                @for (disc of discountOptions; track disc.value) {
                  <button
                    type="button"
                    (click)="setMinDiscount(disc.value)"
                    class="w-full flex items-center justify-between gap-2 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer tabular-nums transition-colors"
                    [class.bg-[#F0FDF4]]="draftState().minDiscount === disc.value"
                    [class.text-[#15803D]]="draftState().minDiscount === disc.value"
                    [class.font-semibold]="draftState().minDiscount === disc.value"
                    [class.text-[#1C1917]]="draftState().minDiscount !== disc.value"
                    [class.hover:bg-[#FAF9F7]]="draftState().minDiscount !== disc.value"
                  >
                    <span class="flex items-center gap-2.5">
                      <span
                        class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                        [class.border-[#15803D]]="draftState().minDiscount === disc.value"
                        [class.border-[#C7C1B5]]="draftState().minDiscount !== disc.value"
                      >
                        @if (draftState().minDiscount === disc.value) {
                          <span class="w-2 h-2 rounded-full bg-[#15803D]"></span>
                        }
                      </span>
                      <span>{{ disc.label }}</span>
                    </span>
                  </button>
                }
              </div>
            }

            @case ('availability') {
              <div class="space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#78716C] px-1 pb-1.5">
                  Store Service &amp; Stock
                </p>

                <button
                  type="button"
                  (click)="toggleInStock()"
                  class="w-full flex items-start gap-2.5 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer hover:bg-[#FAF9F7] transition-colors"
                >
                  <span
                    class="w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors"
                    [class.bg-[#15803D]]="draftState().inStockOnly"
                    [class.border-[#15803D]]="draftState().inStockOnly"
                    [class.text-white]="draftState().inStockOnly"
                    [class.bg-white]="!draftState().inStockOnly"
                    [class.border-[#C7C1B5]]="!draftState().inStockOnly"
                  >
                    @if (draftState().inStockOnly) {
                      <mat-icon class="text-xs">check</mat-icon>
                    }
                  </span>
                  <span>
                    <span class="block font-semibold text-[#1C1917]">In Stock Ready</span>
                    <span class="block text-[11px] text-[#78716C]">Available at 170 Jawahar Marg</span>
                  </span>
                </button>

                <button
                  type="button"
                  (click)="toggleExpressDelivery()"
                  class="w-full flex items-start gap-2.5 px-2 py-2.5 rounded-lg text-xs text-left cursor-pointer hover:bg-[#FAF9F7] transition-colors"
                >
                  <span
                    class="w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors"
                    [class.bg-[#15803D]]="draftState().expressDeliveryOnly"
                    [class.border-[#15803D]]="draftState().expressDeliveryOnly"
                    [class.text-white]="draftState().expressDeliveryOnly"
                    [class.bg-white]="!draftState().expressDeliveryOnly"
                    [class.border-[#C7C1B5]]="!draftState().expressDeliveryOnly"
                  >
                    @if (draftState().expressDeliveryOnly) {
                      <mat-icon class="text-xs">check</mat-icon>
                    }
                  </span>
                  <span>
                    <span class="block font-semibold text-[#1C1917]">Same-Day Indore Delivery</span>
                    <span class="block text-[11px] text-[#78716C]">Express doorstep delivery</span>
                  </span>
                </button>
              </div>
            }
          }

        </div>
      </div>

      <!-- Bottom Action Footer with Count + Explicit Apply Button -->
      <footer class="px-3.5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] border-t border-[#E6E2DA] bg-white flex items-center justify-between gap-3 shrink-0 shadow-[0_-2px_8px_rgba(28,25,23,0.05)]">
        <div class="min-w-0">
          <p class="text-xs font-bold text-[#1C1917] tabular-nums leading-tight">
            {{ draftFilteredCount() }} {{ draftFilteredCount() === 1 ? 'Product' : 'Products' }}
          </p>
          <p class="text-[11px] text-[#78716C] truncate">
            @if (draftActiveFilterCount() > 0) {
              {{ draftActiveFilterCount() }} {{ draftActiveFilterCount() === 1 ? 'filter' : 'filters' }} selected
            } @else {
              Showing all models
            }
          </p>
        </div>

        <button
          type="button"
          (click)="applyFilters()"
          class="bg-[#B91C1C] hover:bg-[#991B1B] active:bg-[#7F1D1D] text-white font-semibold py-2.5 px-7 rounded-lg text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0 shadow-xs"
        >
          <span>Apply</span>
        </button>
      </footer>
    </div>
  `
})
export class MobileFilterSheetComponent {
  readonly productService = inject(ProductService);
  readonly closed = output<void>();

  readonly activeTab = signal<FilterTab>('brand');
  readonly brandQuery = signal('');

  readonly draftState = signal<FilterState>(this.cloneState(this.productService.filterState()));

  readonly categories = this.productService.categories;
  readonly brandNames = this.productService.brandNames;
  readonly totalProductCount = this.productService.totalProductCount;
  readonly categoryCounts = this.productService.categoryCounts;

  readonly draftBrandCounts = computed(() => {
    return this.productService.getBrandCountsForCategory(this.draftState().category);
  });

  readonly draftFilteredCount = computed(() => {
    return this.productService.computeFilteredProducts(this.draftState()).length;
  });

  readonly draftActiveFilterCount = computed(() => {
    const s = this.draftState();
    let count = 0;
    if (s.category !== 'all') count++;
    count += s.brands.length;
    if (s.priceRange[0] !== 0 || s.priceRange[1] !== 150000) count++;
    if (s.minDiscount > 0) count++;
    if (s.inStockOnly) count++;
    if (s.expressDeliveryOnly) count++;
    if (s.searchQuery.trim() !== '') count++;
    return count;
  });

  readonly railTabs: RailTab[] = [
    { id: 'sort', label: 'Sort' },
    { id: 'brand', label: 'Brand' },
    { id: 'category', label: 'Category' },
    { id: 'price', label: 'Price Budget' },
    { id: 'discount', label: 'Savings' },
    { id: 'availability', label: 'Availability' }
  ];

  readonly sortOptions: { label: string; value: SortOption }[] = [
    { label: 'Popularity', value: 'popularity' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Top Rated', value: 'rating' },
    { label: 'Maximum Savings', value: 'discount' }
  ];

  readonly priceOptions = [
    { label: 'Any Budget', min: 0, max: 150000 },
    { label: 'Under ₹15,000', min: 0, max: 15000 },
    { label: '₹15,000 – ₹30,000', min: 15000, max: 30000 },
    { label: '₹30,000 – ₹50,000', min: 30000, max: 50000 },
    { label: 'Above ₹50,000', min: 50000, max: 150000 }
  ];

  readonly discountOptions = [
    { label: 'All Deals', value: 0 },
    { label: '20%+ Off', value: 20 },
    { label: '30%+ Off', value: 30 },
    { label: '40%+ Off', value: 40 }
  ];

  readonly visibleBrands = computed(() => {
    const q = this.brandQuery().trim().toLowerCase();
    const counts = this.draftBrandCounts();
    const list = this.brandNames().filter((b) => !q || b.toLowerCase().includes(q));
    return [...list].sort((a, b) => {
      const ca = counts[a] || 0;
      const cb = counts[b] || 0;
      if (ca > 0 && cb === 0) return -1;
      if (ca === 0 && cb > 0) return 1;
      return a.localeCompare(b);
    });
  });

  private cloneState(s: FilterState): FilterState {
    return {
      ...s,
      brands: [...s.brands],
      priceRange: [s.priceRange[0], s.priceRange[1]] as [number, number]
    };
  }

  hasTabFilter(tabId: FilterTab): boolean {
    const s = this.draftState();
    switch (tabId) {
      case 'sort':
        return s.sortBy !== 'popularity';
      case 'category':
        return s.category !== 'all';
      case 'brand':
        return s.brands.length > 0;
      case 'price':
        return s.priceRange[0] !== 0 || s.priceRange[1] !== 150000;
      case 'discount':
        return s.minDiscount > 0;
      case 'availability':
        return s.inStockOnly || s.expressDeliveryOnly;
    }
  }

  onBrandQueryInput(event: Event) {
    this.brandQuery.set((event.target as HTMLInputElement).value);
  }

  isBrandSelected(brand: string): boolean {
    return this.draftState().brands.includes(brand);
  }

  isPriceRange(min: number, max: number): boolean {
    const r = this.draftState().priceRange;
    return r[0] === min && r[1] === max;
  }

  setSort(sortBy: SortOption) {
    this.draftState.update((current) => ({ ...current, sortBy }));
  }

  setCategory(category: string) {
    this.draftState.update((current) => ({ ...current, category }));
  }

  toggleBrand(brand: string) {
    this.draftState.update((current) => {
      const exists = current.brands.includes(brand);
      return {
        ...current,
        brands: exists ? current.brands.filter((b) => b !== brand) : [...current.brands, brand]
      };
    });
  }

  setPriceRange(min: number, max: number) {
    this.draftState.update((current) => ({ ...current, priceRange: [min, max] }));
  }

  setMinDiscount(minDiscount: number) {
    this.draftState.update((current) => ({ ...current, minDiscount }));
  }

  toggleInStock() {
    this.draftState.update((current) => ({ ...current, inStockOnly: !current.inStockOnly }));
  }

  toggleExpressDelivery() {
    this.draftState.update((current) => ({
      ...current,
      expressDeliveryOnly: !current.expressDeliveryOnly
    }));
  }

  clearAll() {
    this.brandQuery.set('');
    this.draftState.set({
      searchQuery: '',
      category: 'all',
      brands: [],
      priceRange: [0, 150000],
      minDiscount: 0,
      inStockOnly: false,
      expressDeliveryOnly: false,
      sortBy: 'popularity'
    });
  }

  applyFilters() {
    const staged = this.cloneState(this.draftState());
    this.productService.selectedCategory.set(staged.category);
    this.productService.updateFilter(staged);
    if (!staged.searchQuery.trim()) {
      this.productService.globalSearchQuery.set('');
    }
    this.closed.emit();
  }
}
