import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { filter, map } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-category-navigation',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'contents'
  },
  template: `
    <nav class="bg-white border-b border-[#E6E2DA] sticky top-[83px] sm:top-[57px] z-30 shadow-[0_1px_2px_rgba(28,25,23,0.03)]">
      <div class="w-full max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8 2xl:px-10">
        <!-- Clean Single-Row Category Strip -->
        <div class="flex items-center justify-between overflow-x-auto no-scrollbar gap-2.5 lg:gap-3 xl:gap-5 min-w-full h-9 sm:h-10">

          <!-- Home Tab (Selected by Default on Dashboard) -->
          <button
            type="button"
            (click)="goHome()"
            class="flex items-center gap-1.5 h-full px-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer"
            [class.text-[#B91C1C]]="isHomeActive()"
            [class.font-semibold]="isHomeActive()"
            [class.border-[#B91C1C]]="isHomeActive()"
            [class.text-[#57534E]]="!isHomeActive()"
            [class.border-transparent]="!isHomeActive()"
            [class.hover:text-[#1C1917]]="!isHomeActive()"
          >
            <mat-icon class="text-base" [class.opacity-75]="!isHomeActive()">home</mat-icon>
            <span>Home</span>
          </button>

          <!-- All Appliances Tab -->
          <button
            type="button"
            (click)="selectCategory('all')"
            class="flex items-center gap-1.5 h-full px-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer"
            [class.text-[#B91C1C]]="isAllAppliancesActive()"
            [class.font-semibold]="isAllAppliancesActive()"
            [class.border-[#B91C1C]]="isAllAppliancesActive()"
            [class.text-[#57534E]]="!isAllAppliancesActive()"
            [class.border-transparent]="!isAllAppliancesActive()"
            [class.hover:text-[#1C1917]]="!isAllAppliancesActive()"
          >
            <mat-icon class="text-base" [class.opacity-75]="!isAllAppliancesActive()">apps</mat-icon>
            <span>All Appliances</span>
          </button>

          @for (cat of categories(); track cat.id) {
            <button
              type="button"
              (click)="selectCategory(cat.id)"
              class="flex items-center gap-1.5 h-full px-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer"
              [class.text-[#B91C1C]]="isCategoryActive(cat.id)"
              [class.font-semibold]="isCategoryActive(cat.id)"
              [class.border-[#B91C1C]]="isCategoryActive(cat.id)"
              [class.text-[#57534E]]="!isCategoryActive(cat.id)"
              [class.border-transparent]="!isCategoryActive(cat.id)"
              [class.hover:text-[#1C1917]]="!isCategoryActive(cat.id)"
            >
              <mat-icon class="text-base opacity-75">{{ cat.icon }}</mat-icon>
              <span>{{ cat.shortName }}</span>
            </button>
          }

          <!-- Clean Unboxed Offers Link -->
          <button
            type="button"
            (click)="selectOffers()"
            class="flex items-center gap-1 h-full pl-2 pr-0.5 text-xs font-semibold text-[#B91C1C] hover:text-[#991B1B] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer"
            [class.border-[#B91C1C]]="isOffersActive()"
            [class.border-transparent]="!isOffersActive()"
          >
            <mat-icon class="text-base text-[#B91C1C]">local_offer</mat-icon>
            <span>Indore Offers</span>
          </button>

        </div>
      </div>
    </nav>
  `
})
export class CategoryNavigationComponent {
  private readonly router = inject(Router);
  readonly productService = inject(ProductService);

  readonly categories = this.productService.categories;
  readonly activeCategory = this.productService.selectedCategory;

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects)
    ),
    { initialValue: this.router.url || '/' }
  );

  private readonly currentPath = computed(() => {
    return (this.currentUrl() || '/').split('?')[0] || '/';
  });

  readonly isHomeActive = computed(() => {
    const p = this.currentPath();
    return p === '/' || p === '';
  });

  readonly isOffersActive = computed(() => {
    if (!this.currentPath().startsWith('/catalogue')) return false;
    return this.activeCategory() === 'all' && this.productService.filterState().minDiscount >= 30;
  });

  readonly isAllAppliancesActive = computed(() => {
    if (!this.currentPath().startsWith('/catalogue')) return false;
    return this.activeCategory() === 'all' && !this.isOffersActive();
  });

  isCategoryActive(categoryId: string): boolean {
    if (!this.currentPath().startsWith('/catalogue')) return false;
    return this.activeCategory() === categoryId;
  }

  goHome() {
    this.productService.selectedCategory.set('all');
    this.productService.updateFilter({ category: 'all', minDiscount: 0 });
    this.router.navigate(['/']);
  }

  selectCategory(categoryId: string) {
    this.productService.selectedCategory.set(categoryId);
    this.productService.updateFilter({ category: categoryId, minDiscount: 0 });
    this.router.navigate(['/catalogue'], {
      queryParams: categoryId !== 'all' ? { category: categoryId } : {}
    });
  }

  selectOffers() {
    this.productService.selectedCategory.set('all');
    this.productService.updateFilter({ category: 'all', minDiscount: 30 });
    this.router.navigate(['/catalogue'], {
      queryParams: { minDiscount: 30 }
    });
  }
}
