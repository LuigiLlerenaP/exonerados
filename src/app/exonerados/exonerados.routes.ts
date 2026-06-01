import { Routes } from '@angular/router';
import { Administrador } from './layouts/administrador/administrador';

export const exoneradosRoutes: Routes = [
  {
    path: '',
    component: Administrador,
    children: [
      {
        path: 'individual',
        title: 'Gestión Individual de Exonerados',
        loadComponent: () => import('./pages/individual/individual'),
      },
      {
        path: 'masiva',
        title: 'Gestión Masiva de Exonerados',
        loadComponent: () => import('./pages/masiva/masiva'),
      },
      {
        path: '',
        redirectTo: 'individual',
        pathMatch: 'full',
      },
    ],
  },
];

export default exoneradosRoutes;
