// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },

  {
    path: '',
    redirectTo: 'browser',
    pathMatch: 'full'
  },

  {
    path: '',
    loadComponent: () => import('./components/shell/shell').then(m => m.Shell),
    canActivate: [authGuard],
    children: [
  // FRONTEND_ADMIN_URL still points here after login
  { path: 'admin', redirectTo: 'browser' },

  {
    path: 'browser',
    loadComponent: () => import('./components/browser/browser').then(m => m.Browser),
    canActivate: [authGuard]
  },
    ]
  },
  {
    path: 'view/auth/:urn',
    loadComponent: () => import('./components/viewer/viewer').then(m => m.Viewer),
    canActivate: [authGuard]
  },
  {
    path: 'view/:token',
    loadComponent: () => import('./components/viewer/viewer').then(m => m.Viewer)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
