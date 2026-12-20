import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { EnquiryService } from '../../../core/services/enquiry.service';
import { BUSINESS_CONFIG } from '../../../core/config/business.config';

@Component({
  selector: 'app-store-location',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-white rounded-lg border border-[#E6E2DA] overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        
        <!-- Store Information Column (5 cols) -->
        <div class="lg:col-span-5 p-4 sm:p-6 flex flex-col justify-between space-y-4 sm:space-y-5">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-widest text-[#B91C1C] mb-1">
              Flagship Indore Showroom
            </p>

            <h2 class="font-display text-lg sm:text-xl font-bold text-[#1C1917] tracking-tight">
              {{ config.name }}
            </h2>
            <p class="text-xs text-[#78716C] font-medium mt-0.5">
              {{ config.tagline }} · Serving Central India Since {{ config.establishmentYear }}
            </p>

            <!-- Verified Address Box -->
            <div class="mt-4 p-3.5 rounded-md bg-[#FAF9F7] border border-[#E6E2DA] space-y-2">
              <div class="flex items-start gap-2.5">
                <mat-icon class="text-[#B91C1C] text-base shrink-0 mt-0.5">location_on</mat-icon>
                <div class="text-xs text-[#44403C] leading-relaxed">
                  <p class="font-semibold text-[#1C1917]">{{ config.address.line1 }}</p>
                  <p>{{ config.address.landmark }}</p>
                  <p>{{ config.address.city }}, {{ config.address.state }} - {{ config.address.pincode }}</p>
                </div>
              </div>

              <div class="pt-2 border-t border-[#E6E2DA] flex items-center gap-1.5 text-[11px] text-[#15803D] font-medium">
                <mat-icon class="text-xs text-[#15803D]">verified</mat-icon>
                <span>{{ config.address.verificationNote }}</span>
              </div>
            </div>

            <!-- Timings -->
            <div class="mt-3.5 space-y-1.5 text-xs text-[#57534E]">
              <div class="flex items-center gap-2">
                <mat-icon class="text-[#78716C] text-sm">schedule</mat-icon>
                <span><strong class="text-[#1C1917]">Weekdays:</strong> {{ config.timings.weekdays }}</span>
              </div>
              <div class="flex items-center gap-2">
                <mat-icon class="text-[#78716C] text-sm">schedule</mat-icon>
                <span><strong class="text-[#1C1917]">Sunday:</strong> {{ config.timings.sunday }}</span>
              </div>
              <div class="flex items-center gap-2 text-[#15803D] font-medium">
                <mat-icon class="text-[#15803D] text-sm">check_circle</mat-icon>
                <span>Customer Parking & Live Brand Demos Available</span>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="space-y-2 pt-3 border-t border-[#EFECE6]">
            <div class="grid grid-cols-2 gap-2">
              <a
                [href]="config.mapsDirectionsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-center gap-1.5 bg-[#1C1917] hover:bg-[#292524] text-white font-medium py-2 px-3 rounded-lg text-xs transition-colors"
              >
                <mat-icon class="text-sm">directions</mat-icon>
                <span>Get Directions</span>
              </a>

              <a
                [href]="enquiryService.getCallUrl()"
                class="flex items-center justify-center gap-1.5 border border-[#D6D3CD] hover:border-[#1C1917] hover:bg-[#FAF9F7] text-[#1C1917] font-medium py-2 px-3 rounded-lg text-xs transition-colors"
              >
                <mat-icon class="text-sm text-[#B91C1C]">call</mat-icon>
                <span>Call Store</span>
              </a>
            </div>

            <a
              [href]="enquiryService.getGeneralWhatsAppUrl('Hello Anil Appliances Indore! I would like directions or store assistance for visiting 170 Jawahar Marg.')"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full flex items-center justify-center gap-1.5 bg-[#15803D] hover:bg-[#166534] text-white font-medium py-2 px-3 rounded-lg text-xs transition-colors"
            >
              <svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.55 0 8.25 3.7 8.25 8.24 0 2.2-.86 4.28-2.42 5.83a8.21 8.21 0 0 1-5.83 2.42c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3Z"/>
              </svg>
              <span>Chat on WhatsApp Before Visiting</span>
            </a>
          </div>
        </div>

        <!-- Google Maps Embed Column (7 cols) -->
        <div class="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] bg-[#F2F0EB] border-t lg:border-t-0 lg:border-l border-[#E6E2DA]">
          <iframe
            [src]="safeMapsUrl()"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="ANIL APPLIANCES Google Maps Location, 170 Jawahar Marg, Indore"
            class="w-full h-full min-h-[260px] sm:min-h-[380px]"
          ></iframe>

          <!-- Map Pin Overlay -->
          <div class="absolute bottom-3.5 left-3.5 bg-white/95 backdrop-blur-xs p-2.5 rounded-md shadow-md border border-[#E6E2DA] text-xs hidden sm:flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-full bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center">
              <mat-icon class="text-sm">location_on</mat-icon>
            </div>
            <div>
              <p class="font-semibold text-[#1C1917]">170, Jawahar Marg, Indore</p>
              <p class="text-[#78716C] text-[11px]">Near Rajwada & Malharganj Circle</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  `
})
export class StoreLocationComponent {
  readonly config = BUSINESS_CONFIG;
  readonly enquiryService = inject(EnquiryService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly safeMapsUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.config.mapsEmbedUrl)
  );
}
