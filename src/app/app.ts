import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header';
import { CategoryNavigationComponent } from './shared/components/category-navigation/category-navigation';
import { FooterComponent } from './shared/components/footer/footer';
import { WhatsAppButtonComponent } from './shared/components/whatsapp-button/whatsapp-button';
import { EnquiryDrawerComponent } from './shared/components/enquiry-drawer/enquiry-drawer';
import { ToastComponent } from './shared/components/toast/toast';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    CategoryNavigationComponent,
    FooterComponent,
    WhatsAppButtonComponent,
    EnquiryDrawerComponent,
    ToastComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
