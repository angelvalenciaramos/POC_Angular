import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },
  {
    path: 'sales',
    loadComponent: () => import('./features/sales/sales.component')
      .then(m => m.SalesComponent)
  },
  {
    path: 'stock',
    loadComponent: () => import('./features/stock/stock.component')
      .then(m => m.StockComponent)
  },
  {
    path: 'suggestions',
    loadComponent: () => import('./features/suggestions/suggestions.component')
      .then(m => m.SuggestionsComponent)
  },
  {
    path: 'restocks',
    loadComponent: () => import('./features/restocks/restocks.component')
      .then(m => m.RestocksComponent)
  },
  {
    path: 'ingredients',
    loadComponent: () => import('./features/ingredients/ingredients.component')
      .then(m => m.IngredientsComponent)
  },
  { path: '**', redirectTo: 'dashboard' }
];