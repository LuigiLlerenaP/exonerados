import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'exonerados',
    loadChildren: () => import('./exonerados/exonerados.routes'),
  },
];
