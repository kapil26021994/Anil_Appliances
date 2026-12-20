import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { EnquiryService } from '../../../core/services/enquiry.service';

@Component({
  selector: 'app-toast',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fixed bottom-6 left-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      @for (toast of enquiryService.toasts(); track toast.id) {
        <div
          class="pointer-events-auto bg-[#1C1917] text-white p-3.5 rounded-md shadow-xl border border-[#292524] flex items-start gap-3 transition-all"
          role="alert"
        >
          <mat-icon class="text-base text-[#4ADE80] shrink-0 mt-0.5">
            {{ toast.type === 'success' ? 'check_circle' : 'info' }}
          </mat-icon>
          <div class="flex-1 min-w-0">
            <p class="font-display text-xs font-bold leading-tight">{{ toast.title }}</p>
            <p class="text-[11px] text-[#D6D3CD] mt-0.5 leading-snug">{{ toast.message }}</p>
          </div>
          <button
            type="button"
            (click)="enquiryService.dismissToast(toast.id)"
            class="text-[#A8A29E] hover:text-white p-0.5 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <mat-icon class="text-xs">close</mat-icon>
          </button>
        </div>
      }
    </div>
  `
})
export class ToastComponent {
  readonly enquiryService = inject(EnquiryService);
}
