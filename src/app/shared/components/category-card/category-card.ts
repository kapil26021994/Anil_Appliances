import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-category-card',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      (click)="onClick()"
      class="group flex flex-col items-center bg-white rounded-lg border border-[#E6E2DA] p-2.5 sm:p-3 text-center hover:border-[#1C1917] hover:shadow-sm transition-all duration-200 cursor-pointer w-full h-full"
    >
      <!-- Dedicated Studio Appliance Podium -->
      <div class="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 xl:w-full xl:aspect-square rounded-md bg-[#F7F6F2] p-2 overflow-hidden mb-2 border border-[#EFECE6] group-hover:bg-[#F2F0EB] transition-colors flex items-center justify-center">
        <img
          [src]="category().image"
          [alt]="category().name"
          referrerpolicy="no-referrer"
          class="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
          loading="eager"
          decoding="sync"
        />
      </div>

      <!-- Clean Title & Subtle Category Label -->
      <h3 class="font-display text-xs font-bold text-[#1C1917] group-hover:text-[#B91C1C] transition-colors line-clamp-1">
        {{ category().name }}
      </h3>

      <span class="text-[11px] text-[#78716C] group-hover:text-[#44403C] mt-0.5 line-clamp-1">
        {{ category().shortName }}
      </span>
    </button>
  `
})
export class CategoryCardComponent {
  readonly category = input.required<Category>();

  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  onClick() {
    this.productService.selectedCategory.set(this.category().id);
    this.productService.updateFilter({ category: this.category().id });
    this.router.navigate(['/catalogue'], {
      queryParams: { category: this.category().id }
    });
  }
}
