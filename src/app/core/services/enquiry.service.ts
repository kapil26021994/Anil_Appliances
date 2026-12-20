import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { BUSINESS_CONFIG } from '../config/business.config';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  readonly config = BUSINESS_CONFIG;

  // Shortlist / Enquiry Cart of products
  private readonly shortlistedItems = signal<Product[]>([]);
  readonly shortlist = computed(() => this.shortlistedItems());
  readonly shortlistCount = computed(() => this.shortlistedItems().length);

  // Active toast messages
  readonly toasts = signal<ToastMessage[]>([]);

  // Drawer open state
  readonly isEnquiryDrawerOpen = signal<boolean>(false);

  showToast(title: string, message: string, type: 'success' | 'info' | 'warning' = 'success') {
    const id = Math.random().toString(36).substring(2, 9);
    this.toasts.update((current) => [...current, { id, title, message, type }]);
    setTimeout(() => {
      this.dismissToast(id);
    }, 4000);
  }

  dismissToast(id: string) {
    this.toasts.update((current) => current.filter((t) => t.id !== id));
  }

  toggleEnquiryDrawer(open?: boolean) {
    if (open !== undefined) {
      this.isEnquiryDrawerOpen.set(open);
    } else {
      this.isEnquiryDrawerOpen.update((v) => !v);
    }
  }

  toggleShortlist(product: Product) {
    const exists = this.shortlistedItems().some((item) => item.id === product.id);
    if (exists) {
      this.shortlistedItems.update((items) => items.filter((item) => item.id !== product.id));
      this.showToast('Removed from Enquiry Basket', `${product.name} removed.`, 'info');
    } else {
      this.shortlistedItems.update((items) => [...items, product]);
      this.showToast('Added to Enquiry Basket', `${product.name} added. Tap to request store quote!`, 'success');
    }
  }

  isShortlisted(productId: string): boolean {
    return this.shortlistedItems().some((item) => item.id === productId);
  }

  removeFromShortlist(productId: string) {
    this.shortlistedItems.update((items) => items.filter((item) => item.id !== productId));
  }

  clearShortlist() {
    this.shortlistedItems.set([]);
  }

  /**
   * Generates a pre-filled WhatsApp enquiry link for an individual product.
   * Requirement 7: WhatsApp enquiry should generate a pre-filled message
   * containing product name, model and product URL.
   */
  getProductWhatsAppUrl(product: Product, currentUrl?: string): string {
    const url = currentUrl || (typeof window !== 'undefined' ? window.location.href : '');
    const message = [
      `*Enquiry for ANIL APPLIANCES, Indore*`,
      ``,
      `Hello Anil Appliances! I am interested in:`,
      `*Product:* ${product.name}`,
      `*Brand:* ${product.brand}`,
      `*Model:* ${product.modelNumber}`,
      `*Offer Price:* ₹${product.price.toLocaleString('en-IN')}`,
      `*MRP:* ₹${product.mrp.toLocaleString('en-IN')} (${product.discountPercent}% OFF)`,
      ``,
      url ? `*Product Link:* ${url}` : ``,
      ``,
      `Please let me know:`,
      `1. Current best in-store price & festive offers in Indore`,
      `2. Availability & delivery time to my Indore address`,
      `3. Old appliance exchange bonus & 0% EMI options`
    ].filter(Boolean).join('\n');

    return `https://wa.me/${this.config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Generates WhatsApp link for multiple shortlisted items (Combo/Package Deal)
   */
  getShortlistWhatsAppUrl(): string {
    const items = this.shortlistedItems();
    if (items.length === 0) {
      return this.getGeneralWhatsAppUrl();
    }

    const total = items.reduce((sum, item) => sum + item.price, 0);
    const itemList = items
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (Model: ${item.modelNumber}) - ₹${item.price.toLocaleString('en-IN')}`
      )
      .join('\n');

    const message = [
      `*Package Quote Enquiry - ANIL APPLIANCES, Indore*`,
      ``,
      `Hello! I would like to enquire about best combo package price for the following ${items.length} appliances:`,
      ``,
      itemList,
      ``,
      `*Total Catalogue Value:* ₹${total.toLocaleString('en-IN')}`,
      ``,
      `Please share your best combined in-store offer, Indore delivery, and Bajaj Finserv 0% EMI details.`,
      `Thank you!`
    ].join('\n');

    return `https://wa.me/${this.config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /**
   * General WhatsApp link for store customer assistance
   */
  getGeneralWhatsAppUrl(customNote?: string): string {
    const message = customNote || 
      `Hello Anil Appliances, Indore! I am visiting your website and would like assistance regarding home appliances and in-store offers at 170 Jawahar Marg.`;
    return `https://wa.me/${this.config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Direct phone call URL
   */
  getCallUrl(): string {
    return `tel:${this.config.phone}`;
  }
}
