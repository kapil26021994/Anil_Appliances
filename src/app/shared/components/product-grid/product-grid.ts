import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, effect, inject, input, model, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../../core/models/product.model';
import { ProductCardComponent } from '../product-card/product-card';
import { ProductService } from '../../../core/services/product.service';

type SortOption = 'popularity' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

@Component({
  selector: 'app-product-grid',
  imports: [MatIconModule, ProductCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <!-- Desktop Top Bar: Result Count, Segmented Sort Bar & View Switcher -->
      <div class="hidden lg:flex bg-white px-4 py-3 rounded-xl border border-[#E6E2DA] shadow-xs mb-4 flex-wrap items-center justify-between gap-2.5">

        <div class="flex items-center gap-2 text-xs text-[#57534E]">
          <span>
            Showing <strong class="font-display font-bold text-[#1C1917] tabular-nums">{{ visibleProducts().length }}</strong>
            of <strong class="font-semibold text-[#1C1917] tabular-nums">{{ products().length }}</strong>
            {{ products().length === 1 ? 'appliance' : 'appliances' }}
          </span>
          @if (productService.filterState().searchQuery) {
            <span class="text-xs text-[#78716C] truncate max-w-[160px]">
              for "{{ productService.filterState().searchQuery }}"
            </span>
          }
        </div>

        <div class="flex items-center gap-2 ml-auto">
          <!-- Desktop Segmented Sort Track -->
          <div class="flex items-center bg-[#F7F6F2] p-0.5 rounded-lg border border-[#E6E2DA] text-xs">
            @for (tab of sortTabs; track tab.value) {
              <button
                type="button"
                (click)="setSort(tab.value)"
                class="px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap"
                [class.bg-white]="currentSort() === tab.value"
                [class.text-[#1C1917]]="currentSort() === tab.value"
                [class.font-semibold]="currentSort() === tab.value"
                [class.shadow-xs]="currentSort() === tab.value"
                [class.text-[#78716C]]="currentSort() !== tab.value"
                [class.hover:text-[#1C1917]]="currentSort() !== tab.value"
              >
                {{ tab.label }}
              </button>
            }
          </div>

          <!-- View Mode Switcher -->
          <div class="flex items-center border border-[#E6E2DA] rounded-lg p-0.5 bg-[#F7F6F2]">
            <button
              type="button"
              (click)="layoutMode.set('grid')"
              class="p-1.5 rounded-md cursor-pointer transition-all"
              [class.bg-white]="layoutMode() === 'grid'"
              [class.text-[#1C1917]]="layoutMode() === 'grid'"
              [class.shadow-xs]="layoutMode() === 'grid'"
              [class.text-[#A8A29E]]="layoutMode() !== 'grid'"
              aria-label="Grid view"
              title="Grid View"
            >
              <mat-icon class="text-sm">grid_view</mat-icon>
            </button>
            <button
              type="button"
              (click)="layoutMode.set('list')"
              class="p-1.5 rounded-md cursor-pointer transition-all"
              [class.bg-white]="layoutMode() === 'list'"
              [class.text-[#1C1917]]="layoutMode() === 'list'"
              [class.shadow-xs]="layoutMode() === 'list'"
              [class.text-[#A8A29E]]="layoutMode() !== 'list'"
              aria-label="List view"
              title="List View"
            >
              <mat-icon class="text-sm">view_list</mat-icon>
            </button>
          </div>
        </div>
      </div>

      <!-- Products Listing -->
      @if (products().length === 0) {
        <div class="bg-white rounded-xl border border-[#E6E2DA] p-6 sm:p-10 text-center my-4 shadow-xs">
          <div class="w-12 h-12 rounded-xl bg-[#FAF9F7] border border-[#E6E2DA] text-[#57534E] flex items-center justify-center mx-auto mb-3">
            <mat-icon class="text-2xl">search_off</mat-icon>
          </div>
          <h3 class="font-display text-base sm:text-lg font-bold text-[#1C1917]">No Matching Appliances</h3>
          <p class="text-[#78716C] text-xs mt-1 max-w-md mx-auto leading-relaxed">
            No showroom models match all your selected filters right now. Clear filters to browse our complete authorized catalogue.
          </p>
          <button
            type="button"
            (click)="productService.resetFilters()"
            class="mt-4 inline-flex items-center gap-1.5 bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-xs px-4 py-2 rounded-lg cursor-pointer transition-colors"
          >
            <mat-icon class="text-sm">restart_alt</mat-icon>
            <span>Reset All Filters</span>
          </button>
        </div>
      } @else {
        @if (layoutMode() === 'grid') {
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5 xl:gap-4">
            @for (p of visibleProducts(); track p.id) {
              <app-product-card [product]="p" layout="grid"></app-product-card>
            }
          </div>
        } @else {
          <div class="space-y-3 sm:space-y-4">
            @for (p of visibleProducts(); track p.id) {
              <app-product-card [product]="p" layout="list"></app-product-card>
            }
          </div>
        }

        @if (hasMore()) {
          <div class="mt-5 sm:mt-6 text-center">
            <button
              type="button"
              (click)="loadMore()"
              class="bg-white hover:bg-[#FAF9F7] border border-[#D6D3CD] hover:border-[#1C1917] text-[#1C1917] font-medium text-xs px-4 py-2 rounded-lg transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <span>Load More Appliances ({{ products().length - visibleProducts().length }} remaining)</span>
              <mat-icon class="text-sm">expand_more</mat-icon>
            </button>
          </div>
        }
      }
    </div>
  `
})
export class ProductGridComponent {
  readonly products = input.required<Product[]>();
  readonly productService = inject(ProductService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly warmedUrls = new Set<string>();

  readonly layoutMode = model<'grid' | 'list'>('grid');
  readonly displayLimit = signal(24);

  readonly sortTabs: { label: string; value: SortOption }[] = [
    { label: 'Popular', value: 'popularity' },
    { label: 'Low → High', value: 'price-asc' },
    { label: 'High → Low', value: 'price-desc' },
    { label: 'Top Rated', value: 'rating' },
    { label: 'Max Savings', value: 'discount' }
  ];

  readonly currentSort = computed(() => this.productService.filterState().sortBy);

  readonly visibleProducts = computed(() => {
    return this.products().slice(0, this.displayLimit());
  });

  readonly hasMore = computed(() => {
    return this.visibleProducts().length < this.products().length;
  });

  constructor() {
    effect(() => {
      const list = this.visibleProducts();
      if (!isPlatformBrowser(this.platformId)) return;
      for (const p of list) {
        if (!this.warmedUrls.has(p.primaryImage)) {
          this.warmedUrls.add(p.primaryImage);
          const img = new Image();
          img.src = p.primaryImage;
        }
      }
    });
  }

  loadMore() {
    this.displayLimit.update((c) => c + 24);
  }

  setSort(sort: SortOption) {
    this.productService.updateFilter({ sortBy: sort });
  }
}
