import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from '../models/user.model';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

/**
 * Autorise uniquement les rôles listés dans `data.roles` de la route.
 * Exemple : { path: 'admin', canActivate: [authGuard, roleGuard], data: { roles: ['admin'] } }
 */
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const roles = (route.data['roles'] ?? []) as Role[];
  const role = auth.user()?.role;
  if (role && roles.includes(role)) {
    return true;
  }
  inject(NotificationService).erreur("Vous n'avez pas accès à cette page.");
  return inject(Router).createUrlTree(['/trajets']);
};
