import { Routes } from '@angular/router';
import { Home } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: "Joshua's Alterations & Dry Cleaner · Cranston, RI",
  },
  {
    path: 'services/:slug',
    loadComponent: () => import('./features/services/service-detail').then((m) => m.ServiceDetail),
  },
  {
    path: 'book',
    loadComponent: () => import('./features/booking/booking').then((m) => m.Booking),
    title: "Book an appointment · Joshua's",
  },
  {
    path: 'track',
    loadComponent: () => import('./features/tracking/tracking').then((m) => m.Tracking),
    title: "Track your order · Joshua's",
  },
  {
    path: 'credits',
    loadComponent: () => import('./features/credits/credits').then((m) => m.Credits),
    title: "Photo credits · Joshua's",
  },
  { path: '**', redirectTo: '' },
];
