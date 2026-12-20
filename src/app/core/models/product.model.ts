export interface Category {
  id: string;
  name: string;
  shortName: string;
  icon: string; // Material icon or SVG
  image: string;
  description: string;
  featured?: boolean;
}

export interface SpecificationItem {
  label: string;
  value: string;
}

export interface SpecificationGroup {
  group: string;
  items: SpecificationItem[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  modelNumber: string;
  mrp: number;
  price: number;
  discountPercent: number;
  rating: number;
  ratingCount: number;
  inStock: boolean;
  expressDelivery: boolean;
  isBestDeal?: boolean;
  isFeatured?: boolean;
  isLatestOffer?: boolean;
  dealTag?: string; // e.g. "Super Deal", "Top Rated", "Bestseller"
  primaryImage: string;
  galleryImages: string[];
  highlights: string[];
  specifications: SpecificationGroup[];
  description: string;
  warranty: string;
  indoreOffers: string[];
}

export interface FilterState {
  searchQuery: string;
  category: string;
  brands: string[];
  priceRange: [number, number];
  minDiscount: number;
  inStockOnly: boolean;
  expressDeliveryOnly: boolean;
  sortBy: 'popularity' | 'price-asc' | 'price-desc' | 'rating' | 'discount';
}
