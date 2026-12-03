import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'trajets', pathMatch: 'full' },
  {
    path: 'trajets',
    title: "Trajets · COV'UNI",
    loadComponent: () => import('./pages/trajet-list/trajet-list').then((m) => m.TrajetList),
  },
  {
    path: 'trajets/nouveau',
    title: "Proposer un trajet · COV'UNI",
    canActivate: [authGuard],
    loadComponent: () => import('./pages/trajet-form/trajet-form').then((m) => m.TrajetForm),
  },
  {
    path: 'trajets/:id',
    title: "Détail du trajet · COV'UNI",
    loadComponent: () => import('./pages/trajet-detail/trajet-detail').then((m) => m.TrajetDetail),
  },
  {
    path: 'trajets/:id/modifier',
    title: "Modifier le trajet · COV'UNI",
    canActivate: [authGuard],
    loadComponent: () => import('./pages/trajet-form/trajet-form').then((m) => m.TrajetForm),
  },
  {
    path: 'reservations',
    title: "Mes réservations · COV'UNI",
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
  },
  {
    path: 'admin',
    title: "Administration · COV'UNI",
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    loadComponent: () => import('./pages/admin/admin').then((m) => m.Admin),
  },
  {
    path: 'login',
    title: "Connexion · COV'UNI",
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    title: "Inscription · COV'UNI",
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: '**',
    title: "Page introuvable · COV'UNI",
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
