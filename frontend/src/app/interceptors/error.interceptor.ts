import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

/** Transforme une réponse d'erreur de l'API en message lisible. */
export function messageErreur(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return "Impossible de joindre le serveur. Vérifiez que l'API est démarrée.";
  }
  const corps = err.error;
  if (corps?.erreurs?.length) {
    return corps.erreurs.join(' • ');
  }
  if (corps?.message) {
    return corps.message;
  }
  return `Erreur ${err.status} : ${err.statusText || 'inconnue'}`;
}

/** Gestion centralisée des erreurs HTTP : notification + déconnexion si 401. */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(NotificationService);
  const auth = inject(AuthService);

  return next(req).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse) {
        const estLogin = req.url.includes('/auth/login');
        if (err.status === 401 && !estLogin && auth.estConnecte()) {
          auth.logout();
          notifications.erreur('Votre session a expiré, veuillez vous reconnecter.');
        } else {
          notifications.erreur(messageErreur(err));
        }
      }
      return throwError(() => err);
    }),
  );
};
