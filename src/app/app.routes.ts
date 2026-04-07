import { Routes } from '@angular/router';

export const routes: Routes = [
  // {
  //   path: 'home',
  //   loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  // },
  // {
  //   path: '',
  //   redirectTo: 'home',
  //   pathMatch: 'full',
  // },
  // {
  //   path: 'dashboard',
  //   loadComponent: () => import('./pages/dashboard/dashboard.page').then( m => m.DashboardPage)
  // },
  // {
  //   path: 'add-transaction',
  //   loadComponent: () => import('./pages/add-transaction/add-transaction.page').then( m => m.AddTransactionPage)
  // },
  // {
  //   path: 'transactions',
  //   loadComponent: () => import('./pages/transactions/transactions.page').then( m => m.TransactionsPage)
  // },


  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage),
  },
  {
    path: 'add-transaction',
    loadComponent: () =>
      import('./pages/add-transaction/add-transaction.page').then(m => m.AddTransactionPage),
  },

];
