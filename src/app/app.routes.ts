import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomePageComponent),
    title: 'ANIL APPLIANCES – Home Appliances Store, Indore'
  },
  {
    path: 'catalogue',
    loadComponent: () => import('./pages/catalogue/catalogue').then((m) => m.CataloguePageComponent),
    title: 'Appliances Catalogue – ANIL APPLIANCES Indore'
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-detail/product-detail').then((m) => m.ProductDetailsPageComponent),
    title: 'Product Details – ANIL APPLIANCES Indore'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPageComponent),
    title: 'Store Location & Contact – ANIL APPLIANCES Indore'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
