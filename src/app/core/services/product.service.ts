import { Injectable, computed, signal } from '@angular/core';
import { Category, FilterState, Product } from '../models/product.model';
import { CATEGORIES_DATA, POPULAR_BRANDS, PRODUCTS_DATA, WHY_CHOOSE_US, LATEST_OFFERS_BANNERS } from '../data/products.data';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly allProducts = signal<Product[]>(PRODUCTS_DATA);
  private readonly allCategories = signal<Category[]>(CATEGORIES_DATA);
  private readonly popularBrands = signal(POPULAR_BRANDS);
  private readonly whyChooseUsList = signal(WHY_CHOOSE_US);
  private readonly latestOffers = signal(LATEST_OFFERS_BANNERS);

  // Global search query that can be accessed or updated from Header search bar
  readonly globalSearchQuery = signal<string>('');

  // Selected Category filter
  readonly selectedCategory = signal<string>('all');

  // Active filters for catalogue page
  readonly filterState = signal<FilterState>({
    searchQuery: '',
    category: 'all',
    brands: [],
    priceRange: [0, 150000],
    minDiscount: 0,
    inStockOnly: false,
    expressDeliveryOnly: false,
    sortBy: 'popularity'
  });

  // Computed signals
  readonly categories = computed(() => this.allCategories());
  readonly brands = computed(() => this.popularBrands());
  readonly whyChooseUs = computed(() => this.whyChooseUsList());
  readonly offers = computed(() => this.latestOffers());

  readonly bestDeals = computed(() => {
    return this.allProducts().filter((p) => p.isBestDeal);
  });

  readonly featuredProducts = computed(() => {
    return this.allProducts().filter((p) => p.isFeatured);
  });

  readonly totalProductCount = computed(() => this.allProducts().length);

  readonly categoryCounts = computed(() => {
    const counts: Record<string, number> = {};
    this.allProducts().forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  });

  readonly brandNames = computed(() => {
    const set = new Set<string>();
    this.allProducts().forEach((p) => set.add(p.brand));
    return Array.from(set).sort();
  });

  readonly brandCounts = computed(() => {
    return this.getBrandCountsForCategory(this.filterState().category);
  });

  readonly activeFilterCount = computed(() => {
    const s = this.filterState();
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

  getBrandCountsForCategory(selectedCat: string): Record<string, number> {
    const counts: Record<string, number> = {};
    const source =
      selectedCat && selectedCat !== 'all'
        ? this.allProducts().filter((p) => p.category === selectedCat)
        : this.allProducts();
    source.forEach((p) => {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    });
    return counts;
  }

  computeFilteredProducts(state: FilterState): Product[] {
    let result = [...this.allProducts()];

    // Search query filter
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.modelNumber.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (state.category && state.category !== 'all') {
      result = result.filter((p) => p.category === state.category);
    }

    // Brand filter
    if (state.brands.length > 0) {
      result = result.filter((p) => state.brands.includes(p.brand));
    }

    // Price range filter
    result = result.filter(
      (p) => p.price >= state.priceRange[0] && p.price <= state.priceRange[1]
    );

    // Min discount filter
    if (state.minDiscount > 0) {
      result = result.filter((p) => p.discountPercent >= state.minDiscount);
    }

    // In-stock only
    if (state.inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // Express delivery only
    if (state.expressDeliveryOnly) {
      result = result.filter((p) => p.expressDelivery);
    }

    // Sorting
    switch (state.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        result.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case 'popularity':
      default:
        result.sort((a, b) => (b.isBestDeal ? 1 : 0) - (a.isBestDeal ? 1 : 0) || b.ratingCount - a.ratingCount);
        break;
    }

    return result;
  }

  // Filtered products based on filterState
  readonly filteredProducts = computed(() => {
    return this.computeFilteredProducts(this.filterState());
  });

  getProductById(id: string): Product | undefined {
    return this.allProducts().find((p) => p.id === id);
  }

  getRelatedProducts(currentProductId: string, category: string, limit = 4): Product[] {
    return this.allProducts()
      .filter((p) => p.id !== currentProductId && (p.category === category || p.isFeatured))
      .slice(0, limit);
  }

  getCategoryById(id: string): Category | undefined {
    return this.allCategories().find((c) => c.id === id);
  }

  updateFilter(partial: Partial<FilterState>) {
    this.filterState.update((current) => ({
      ...current,
      ...partial
    }));
  }

  resetFilters() {
    this.selectedCategory.set('all');
    this.filterState.set({
      searchQuery: '',
      category: 'all',
      brands: [],
      priceRange: [0, 150000],
      minDiscount: 0,
      inStockOnly: false,
      expressDeliveryOnly: false,
      sortBy: 'popularity'
    });
    this.globalSearchQuery.set('');
  }

  toggleBrandFilter(brand: string) {
    this.filterState.update((current) => {
      const exists = current.brands.includes(brand);
      const newBrands = exists
        ? current.brands.filter((b) => b !== brand)
        : [...current.brands, brand];
      return {
        ...current,
        brands: newBrands
      };
    });
  }
}
