import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { EnquiryService } from '../../../core/services/enquiry.service';

@Component({
  selector: 'app-enquiry-drawer',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (enquiryService.isEnquiryDrawerOpen()) {
      <div class="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
        <button
          type="button"
          aria-label="Close quote drawer backdrop"
          class="fixed inset-0 bg-[#1C1917]/55 backdrop-blur-xs transition-opacity duration-300 w-full h-full border-0 p-0 cursor-default"
          (click)="enquiryService.toggleEnquiryDrawer(false)"
        ></button>

        <div class="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
          <div class="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-[#E6E2DA]">

            <!-- Drawer Header -->
            <div class="px-4 py-3.5 bg-[#1C1917] text-white flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <div class="w-7 h-7 rounded-md bg-[#B91C1C] text-white flex items-center justify-center shrink-0">
                  <mat-icon class="text-sm">receipt_long</mat-icon>
                </div>
                <div>
                  <h2 id="slide-over-title" class="font-display text-sm sm:text-base font-bold text-white leading-tight">Quote Basket</h2>
                  <p class="text-[11px] text-[#A8A29E] tabular-nums">
                    {{ enquiryService.shortlistCount() }} {{ enquiryService.shortlistCount() === 1 ? 'Appliance' : 'Appliances' }} Selected
                  </p>
                </div>
              </div>

              <button
                type="button"
                (click)="enquiryService.toggleEnquiryDrawer(false)"
                class="p-1.5 rounded-lg text-[#A8A29E] hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                aria-label="Close quote drawer"
              >
                <mat-icon class="text-lg">close</mat-icon>
              </button>
            </div>

            <!-- Drawer Content -->
            <div class="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-2.5">
              @if (enquiryService.shortlistCount() === 0) {
                <div class="text-center py-14 px-4">
                  <div class="w-14 h-14 rounded-full bg-[#F7F6F2] border border-[#E6E2DA] text-[#B91C1C] flex items-center justify-center mx-auto mb-3">
                    <mat-icon class="text-2xl">shopping_bag</mat-icon>
                  </div>
                  <h3 class="font-display text-sm sm:text-base font-bold text-[#1C1917]">Your Quote Basket is Empty</h3>
                  <p class="text-xs text-[#78716C] mt-1 max-w-xs mx-auto leading-relaxed">
                    Browse our catalogue and tap the bookmark icon on any appliance to request a combined Indore store quote.
                  </p>
                  <button
                    type="button"
                    (click)="enquiryService.toggleEnquiryDrawer(false)"
                    routerLink="/catalogue"
                    class="mt-4 bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-xs px-4 py-2 rounded-lg cursor-pointer transition-colors"
                  >
                    Browse Appliances
                  </button>
                </div>
              } @else {
                <div class="flex items-center justify-between text-xs text-[#78716C] pb-2 border-b border-[#EFECE6]">
                  <span>Selected for Indore Store Quote:</span>
                  <button
                    type="button"
                    (click)="enquiryService.clearShortlist()"
                    class="text-[#B91C1C] hover:underline cursor-pointer font-semibold"
                  >
                    Clear All
                  </button>
                </div>

                @for (item of enquiryService.shortlist(); track item.id) {
                  <div class="flex items-center gap-3 p-2.5 bg-[#FAF9F7] border border-[#E6E2DA] rounded-lg relative">
                    <img
                      [src]="item.primaryImage"
                      [alt]="item.name"
                      referrerpolicy="no-referrer"
                      class="w-12 h-12 object-contain rounded bg-white p-1 border border-[#EFECE6] shrink-0"
                    />

                    <div class="flex-1 min-w-0">
                      <p class="font-display text-xs font-semibold text-[#1C1917] truncate">{{ item.name }}</p>
                      <p class="text-[11px] text-[#78716C] font-mono truncate">
                        {{ item.brand }} · {{ item.modelNumber }}
                      </p>
                      <div class="flex items-baseline gap-2 mt-0.5 tabular-nums">
                        <span class="text-xs font-bold text-[#1C1917]">
                          ₹{{ item.price.toLocaleString('en-IN') }}
                        </span>
                        <span class="text-[10px] text-[#A8A29E] line-through">
                          ₹{{ item.mrp.toLocaleString('en-IN') }}
                        </span>
                        <span class="text-[10px] text-[#15803D] font-semibold">
                          {{ item.discountPercent }}% off
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      (click)="enquiryService.removeFromShortlist(item.id)"
                      class="p-1 text-[#A8A29E] hover:text-[#B91C1C] rounded transition-colors cursor-pointer"
                      title="Remove from basket"
                    >
                      <mat-icon class="text-base">delete_outline</mat-icon>
                    </button>
                  </div>
                }

                <div class="p-3 bg-[#FAF9F7] border border-[#E6E2DA] rounded-lg text-xs text-[#44403C] space-y-1">
                  <p class="font-semibold flex items-center gap-1.5 text-[#1C1917]">
                    <mat-icon class="text-sm text-[#B91C1C]">redeem</mat-icon>
                    <span>Combo Savings Tip</span>
                  </p>
                  <p class="text-[11px] text-[#57534E] leading-relaxed">
                    Buying multiple appliances? Our Jawahar Marg store offers package bundle discounts and combined exchange value on old appliances.
                  </p>
                </div>
              }
            </div>

            <!-- Drawer Footer -->
            @if (enquiryService.shortlistCount() > 0) {
              <div class="p-3.5 sm:p-4 bg-white border-t border-[#E6E2DA] space-y-2.5">
                <div class="flex items-center justify-between text-xs sm:text-sm">
                  <span class="text-[#57534E] font-medium">Estimated Total:</span>
                  <span class="font-display text-base sm:text-lg font-bold text-[#1C1917] tabular-nums">
                    ₹{{ totalShortlistPrice().toLocaleString('en-IN') }}
                  </span>
                </div>

                <a
                  [href]="enquiryService.getShortlistWhatsAppUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full flex items-center justify-center gap-1.5 bg-[#15803D] hover:bg-[#166534] text-white font-medium py-2 px-4 rounded-lg text-xs transition-colors"
                >
                  <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.55 0 8.25 3.7 8.25 8.24 0 2.2-.86 4.28-2.42 5.83a8.21 8.21 0 0 1-5.83 2.42c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3Z"/>
                  </svg>
                  <span>Request Package Quote on WhatsApp</span>
                </a>

                <p class="text-center text-[11px] text-[#78716C]">
                  Direct reply from our Indore showroom team
                </p>
              </div>
            }

          </div>
        </div>
      </div>
    }
  `
})
export class EnquiryDrawerComponent {
  readonly enquiryService = inject(EnquiryService);

  readonly totalShortlistPrice = computed(() => {
    return this.enquiryService.shortlist().reduce((sum, item) => sum + item.price, 0);
  });
}
