import { Routes } from '@angular/router';
import { authGuard } from './services/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/dashboard/dashboard')
        .then((c) => c.Dashboard),
  },

  {
    path: 'users',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/users/users')
        .then((c) => c.Users),
  },

  {
    path: 'user-form/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/user-form/user-form')
        .then((c) => c.UserForm),
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login')
        .then((c) => c.Login),
  },
];