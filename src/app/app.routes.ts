import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },
  {
    path: 'catalog',
    loadComponent: () => import('./components/game-list/game-list.component').then(m => m.GameListComponent),
  },
  {
    path: 'catalog2',
    loadComponent: () => import('./presentation/catalog/pages/catalog/catalog').then(m => m.Catalog),
  },
  {
    path: 'register',
    loadComponent: () => import('./components/game-register/game-register.component').then(m => m.GameRegisterComponent),
  },
  // {
  //   path: 'categories',
  //   loadComponent: () => import('./components/categories/categories.component').then(m => m.CategoriesComponent),
  // },
  {
    path: 'categories',
    loadComponent: () => import('./presentation/categories/pages/categories/categories').then(m => m.Categories),
  },
  { path: '**', redirectTo: 'catalog' },
];
