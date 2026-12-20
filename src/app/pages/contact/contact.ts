import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { StoreLocationComponent } from '../../shared/components/store-location/store-location';
import { EnquiryService } from '../../core/services/enquiry.service';
import { BUSINESS_CONFIG } from '../../core/config/business.config';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, MatIconModule, StoreLocationComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8 2xl:px-10 py-4 sm:py-6 space-y-5 sm:space-y-6">
      
      <!-- Top Editorial Showroom Header -->
      <div class="bg-[#1C1917] text-white p-4 sm:p-7 rounded-lg border border-[#292524] relative overflow-hidden">
        <div class="max-w-2xl space-y-2 relative z-10">
          <p class="text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
            Visit Our Showroom · Est. {{ config.establishmentYear }}
          </p>
          <h1 class="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
            Contact ANIL APPLIANCES, Indore
          </h1>
          <p class="text-xs sm:text-sm text-[#D6D3CD] leading-relaxed">
            Have questions about appliance capacity, current in-store deals, or old appliance exchange? Visit us at Jawahar Marg or reach our team directly.
          </p>
        </div>
      </div>

      <!-- Verified Address Card with Direct Contact Tiles -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        
        <!-- Address Tile -->
        <div class="bg-white p-4 rounded-lg border border-[#E6E2DA] flex items-start gap-3">
          <div class="w-9 h-9 rounded-md bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center shrink-0">
            <mat-icon class="text-lg">location_on</mat-icon>
          </div>
          <div class="space-y-1">
            <h3 class="text-xs font-bold text-[#78716C] uppercase tracking-wider">Store Address</h3>
            <p class="font-display text-sm font-bold text-[#1C1917]">{{ config.address.line1 }}</p>
            <p class="text-xs text-[#57534E]">{{ config.address.landmark }}</p>
            <p class="text-xs text-[#57534E]">{{ config.address.city }}, {{ config.address.state }} - {{ config.address.pincode }}</p>
            <p class="text-[11px] text-[#15803D] font-semibold pt-0.5">
              Verified Storefront
            </p>
          </div>
        </div>

        <!-- Phone & Call Tile -->
        <div class="bg-white p-4 rounded-lg border border-[#E6E2DA] flex items-start gap-3">
          <div class="w-9 h-9 rounded-md bg-[#F7F6F2] text-[#1C1917] flex items-center justify-center shrink-0">
            <mat-icon class="text-lg">call</mat-icon>
          </div>
          <div class="space-y-1">
            <h3 class="text-xs font-bold text-[#78716C] uppercase tracking-wider">Phone Enquiries</h3>
            <p class="font-mono text-sm font-bold text-[#1C1917]">{{ config.phoneDisplay }}</p>
            <p class="text-xs text-[#15803D] font-mono font-medium">WhatsApp: {{ config.whatsappDisplay }}</p>
            <p class="text-xs text-[#57534E] font-mono">Landline: {{ config.secondaryPhone }}</p>
            <a
              [href]="enquiryService.getCallUrl()"
              class="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] hover:underline pt-0.5"
            >
              <span>Call Showroom Now</span>
              <mat-icon class="text-xs">arrow_forward</mat-icon>
            </a>
          </div>
        </div>

        <!-- Timings Tile -->
        <div class="bg-white p-4 rounded-lg border border-[#E6E2DA] flex items-start gap-3">
          <div class="w-9 h-9 rounded-md bg-[#F7F6F2] text-[#1C1917] flex items-center justify-center shrink-0">
            <mat-icon class="text-lg">schedule</mat-icon>
          </div>
          <div class="space-y-1">
            <h3 class="text-xs font-bold text-[#78716C] uppercase tracking-wider">Showroom Timings</h3>
            <p class="text-xs font-semibold text-[#1C1917]">{{ config.timings.weekdays }}</p>
            <p class="text-xs text-[#57534E]">{{ config.timings.sunday }}</p>
            <p class="text-[11px] text-[#78716C] pt-0.5">{{ config.timings.holidays }}</p>
          </div>
        </div>

      </div>

      <!-- Interactive Google Maps Section -->
      <div>
        <div class="mb-3">
          <h2 class="font-display text-base sm:text-lg font-bold text-[#1C1917]">
            Showroom Location on Google Maps
          </h2>
          <p class="text-xs text-[#78716C]">
            Interactive map with driving directions to 170 Jawahar Marg, Indore
          </p>
        </div>
        <app-store-location></app-store-location>
      </div>

      <!-- Send Direct Message / WhatsApp Quotation Form -->
      <div class="bg-white p-4 sm:p-6 lg:p-7 rounded-lg border border-[#E6E2DA]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div class="lg:col-span-5 space-y-3">
            <p class="text-xs font-semibold text-[#B91C1C] uppercase tracking-wider">
              Quick In-Store Enquiry
            </p>
            <h2 class="font-display text-lg sm:text-xl font-bold text-[#1C1917]">
              Send an Enquiry to Our Indore Team
            </h2>
            <p class="text-xs sm:text-sm text-[#78716C] leading-relaxed">
              Fill in your details and we will contact you with model availability, best showroom pricing, or connect with you on WhatsApp.
            </p>
            <div class="pt-2 space-y-2 text-xs text-[#44403C]">
              <p class="flex items-center gap-2">
                <mat-icon class="text-sm text-[#15803D]">verified</mat-icon>
                <span>Lowest price guarantee on authorized brand stock</span>
              </p>
              <p class="flex items-center gap-2">
                <mat-icon class="text-sm text-[#15803D]">local_shipping</mat-icon>
                <span>Same-day doorstep delivery across Indore</span>
              </p>
              <p class="flex items-center gap-2">
                <mat-icon class="text-sm text-[#15803D]">currency_rupee</mat-icon>
                <span>Instant exchange valuation for old appliances</span>
              </p>
            </div>
          </div>

          <div class="lg:col-span-7">

          @if (formSubmitted()) {
            <div class="mt-4 p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-md text-[#166534] text-xs space-y-2">
              <p class="font-semibold flex items-center gap-2">
                <mat-icon class="text-[#15803D] text-base">check_circle</mat-icon>
                <span>Thank you! Your enquiry has been received by ANIL APPLIANCES.</span>
              </p>
              <p class="text-[#44403C] text-xs">
                Our Indore showroom advisor will call or WhatsApp you within 15 minutes during store hours.
              </p>
              <button
                type="button"
                (click)="formSubmitted.set(false)"
                class="mt-1 text-xs font-semibold text-[#B91C1C] underline cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          } @else {
            <form [formGroup]="contactForm" (submit)="onSubmit($event)" class="space-y-3.5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                
                <div>
                  <label for="customer-name" class="block text-[11px] font-semibold text-[#44403C] uppercase mb-1">
                    Your Name *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    formControlName="name"
                    placeholder="e.g. Rahul Sharma"
                    class="w-full h-9 px-3 text-xs bg-[#FAF9F7] border border-[#D6D3CD] rounded-lg focus:bg-white focus:outline-none focus:border-[#1C1917]"
                  />
                  @if (contactForm.get('name')?.touched && contactForm.get('name')?.invalid) {
                    <p class="text-[11px] text-[#B91C1C] mt-1">Please enter your name.</p>
                  }
                </div>

                <div>
                  <label for="customer-phone" class="block text-[11px] font-semibold text-[#44403C] uppercase mb-1">
                    Mobile Number (WhatsApp) *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    formControlName="phone"
                    placeholder="e.g. 9826012345"
                    class="w-full h-9 px-3 text-xs bg-[#FAF9F7] border border-[#D6D3CD] rounded-lg focus:bg-white focus:outline-none focus:border-[#1C1917] font-mono"
                  />
                  @if (contactForm.get('phone')?.touched && contactForm.get('phone')?.invalid) {
                    <p class="text-[11px] text-[#B91C1C] mt-1">Please enter a valid 10-digit mobile number.</p>
                  }
                </div>

              </div>

              <div>
                <label for="customer-appliance" class="block text-[11px] font-semibold text-[#44403C] uppercase mb-1">
                  Appliance You Are Interested In
                </label>
                <select
                  id="customer-appliance"
                  formControlName="appliance"
                  class="w-full h-9 px-3 text-xs bg-[#FAF9F7] border border-[#D6D3CD] rounded-lg focus:bg-white focus:outline-none focus:border-[#1C1917]"
                >
                  <option value="Air Conditioners">Air Conditioners (Split / Inverter)</option>
                  <option value="Refrigerators">Refrigerators (Double Door / Frost Free)</option>
                  <option value="Washing Machines">Washing Machines (Front Load / Top Load)</option>
                  <option value="LED TVs">Smart TVs / 4K UHD LED TVs</option>
                  <option value="Air Coolers">Desert / Tower Air Coolers</option>
                  <option value="Microwave Ovens">Microwave Ovens / OTG</option>
                  <option value="Kitchen Appliances">Kitchen Appliances (Chimney, Mixer, Cooktop)</option>
                  <option value="Water Purifiers">Water Purifiers (RO + UV + Alkaline)</option>
                  <option value="Combo / Multiple Appliances">Combo / Multiple Appliances (Exchange Package)</option>
                </select>
              </div>

              <div>
                <label for="customer-message" class="block text-[11px] font-semibold text-[#44403C] uppercase mb-1">
                  Message / Specific Model / Indore Area
                </label>
                <textarea
                  id="customer-message"
                  formControlName="message"
                  rows="3"
                  placeholder="Share any preferred brand, room dimensions, or old appliance exchange details..."
                  class="w-full p-2.5 text-xs bg-[#FAF9F7] border border-[#D6D3CD] rounded-lg focus:bg-white focus:outline-none focus:border-[#1C1917]"
                ></textarea>
              </div>

              <div class="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  [disabled]="contactForm.invalid"
                  class="bg-[#1C1917] hover:bg-[#292524] disabled:bg-[#D6D3CD] text-white font-medium text-xs px-4 py-2 rounded-lg cursor-pointer transition-colors"
                >
                  Submit Enquiry
                </button>

                <a
                  [href]="whatsappFormUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="bg-[#15803D] hover:bg-[#166534] text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.55 0 8.25 3.7 8.25 8.24 0 2.2-.86 4.28-2.42 5.83a8.21 8.21 0 0 1-5.83 2.42c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3Z"/>
                  </svg>
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </form>
          }
          </div>
        </div>
      </div>

    </div>
  `
})
export class ContactPageComponent {
  readonly config = BUSINESS_CONFIG;
  readonly enquiryService = inject(EnquiryService);

  readonly formSubmitted = signal(false);

  readonly contactForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    phone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
    appliance: new FormControl('Air Conditioners'),
    message: new FormControl('')
  });

  readonly whatsappFormUrl = signal<string>(this.buildWhatsAppUrl());

  constructor() {
    this.contactForm.valueChanges.subscribe(() => {
      this.whatsappFormUrl.set(this.buildWhatsAppUrl());
    });
  }

  private buildWhatsAppUrl(): string {
    const val = this.contactForm.value;
    const msg = [
      `*Enquiry from Website - ANIL APPLIANCES, Indore*`,
      `*Name:* ${val.name || 'Customer'}`,
      `*Phone:* ${val.phone || 'Not specified'}`,
      `*Appliance Interested:* ${val.appliance || 'Air Conditioners'}`,
      `*Message:* ${val.message || 'Please share best Indore store offer and availability.'}`
    ].join('\n');

    return this.enquiryService.getGeneralWhatsAppUrl(msg);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.contactForm.valid) {
      this.formSubmitted.set(true);
      this.enquiryService.showToast(
        'Enquiry Submitted',
        'Our Indore store team will get in touch shortly.',
        'success'
      );
    }
  }
}
