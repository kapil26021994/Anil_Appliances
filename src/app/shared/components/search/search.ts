import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-search',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onClickOutside($event)'
  },
  template: `
    <div class="relative w-full">
      <form (submit)="onSearchSubmit($event)" class="relative flex items-center w-full">
        <input
          #searchInput
          type="text"
          [value]="searchTerm()"
          (input)="onInputChange($event)"
          (focus)="isFocused.set(true)"
          placeholder="Search ACs, fridges, TVs, brands..."
          class="w-full h-8 sm:h-9 pl-3 pr-14 text-xs sm:text-sm bg-[#F7F6F2] text-[#1C1917] placeholder-[#78716C] border border-[#DDD8CE] rounded-lg focus:bg-white focus:border-[#1C1917] focus:outline-none transition-colors"
          aria-label="Search products"
        />

        @if (searchTerm()) {
          <button
            type="button"
            (click)="clearSearch()"
            class="absolute right-8 text-[#78716C] hover:text-[#1C1917] p-1 cursor-pointer"
            title="Clear search"
          >
            <mat-icon class="text-sm leading-none">close</mat-icon>
          </button>
        }

        <button
          type="submit"
          class="absolute right-0 h-full px-2.5 text-[#57534E] hover:text-[#B91C1C] rounded-r-lg flex items-center justify-center transition-colors cursor-pointer"
          title="Search"
        >
          <mat-icon class="text-base sm:text-lg">search</mat-icon>
        </button>
      </form>

      <!-- Instant Live Search Suggestions Dropdown -->
      @if (isFocused() && suggestions().length > 0) {
        <div class="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-lg shadow-xl border border-[#E6E2DA] z-50 overflow-hidden divide-y divide-[#F2F0EB]">
          <div class="px-3.5 py-2 bg-[#FAF9F7] text-[11px] font-semibold tracking-wide text-[#78716C] uppercase flex items-center justify-between">
            <span>Matching Appliances</span>
            <button
              type="button"
              class="text-[#B91C1C] hover:underline cursor-pointer bg-transparent border-0 p-0 text-[11px] font-semibold"
              (click)="onSearchSubmit($event)"
            >
              View all results
            </button>
          </div>

          <div class="max-h-80 overflow-y-auto divide-y divide-[#F2F0EB]">
            @for (item of suggestions(); track item.id) {
              <button
                type="button"
                (mousedown)="selectProduct(item)"
                class="w-full text-left flex items-center gap-3 px-3.5 py-2.5 hover:bg-[#FAF9F7] cursor-pointer transition-colors bg-white border-0"
              >
                <img
                  [src]="item.primaryImage"
                  [alt]="item.name"
                  referrerpolicy="no-referrer"
                  class="w-10 h-10 object-contain rounded bg-[#F7F6F2] p-1 border border-[#E6E2DA] shrink-0"
                />
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-semibold text-[#1C1917] truncate">{{ item.name }}</p>
                  <p class="text-[11px] text-[#78716C] font-mono">
                    {{ item.brand }} · {{ item.modelNumber }}
                  </p>
                </div>
                <div class="text-right shrink-0">
                  <p class="text-xs font-bold text-[#1C1917] tabular-nums">₹{{ item.price.toLocaleString('en-IN') }}</p>
                  <p class="text-[10px] text-[#15803D] font-semibold">{{ item.discountPercent }}% off</p>
                </div>
              </button>
            }
          </div>

          <button
            type="button"
            (mousedown)="onSearchSubmit($event)"
            class="w-full p-2.5 bg-[#FAF9F7] text-center text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer border-0 block"
          >
            See all results for "{{ searchTerm() }}"
          </button>
        </div>
      }
    </div>
  `
})
export class SearchComponent {
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly elementRef = inject(ElementRef);

  readonly searchTerm = signal('');
  readonly isFocused = signal(false);

  readonly suggestions = signal<Product[]>([]);

  onClickOutside(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isFocused.set(false);
    }
  }

  onInputChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    if (value.trim().length >= 2) {
      const q = value.toLowerCase().trim();
      const matches = this.productService.filteredProducts().filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.modelNumber.toLowerCase().includes(q)
      ).slice(0, 6);
      this.suggestions.set(matches);
    } else {
      this.suggestions.set([]);
    }
  }

  clearSearch() {
    this.searchTerm.set('');
    this.suggestions.set([]);
  }

  selectProduct(product: Product) {
    this.isFocused.set(false);
    this.router.navigate(['/product', product.id]);
  }

  onSearchSubmit(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    const query = this.searchTerm().trim();
    this.isFocused.set(false);
    this.productService.updateFilter({ searchQuery: query });
    this.router.navigate(['/catalogue'], {
      queryParams: query ? { q: query } : {}
    });
  }
}
