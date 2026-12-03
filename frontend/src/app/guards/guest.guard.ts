import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Empêche un utilisateur déjà connecté d'accéder aux pages de connexion / inscription. */
export const guestGuard: CanActivateFn = () =>
  inject(AuthService).estConnecte() ? inject(Router).createUrlTree(['/trajets']) : true;
