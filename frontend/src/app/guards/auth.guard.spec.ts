import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  const executer = () =>
    TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url: '/reservations' } as RouterStateSnapshot),
    );

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
  });

  it('redirige vers /login avec returnUrl si non connecté', () => {
    const resultat = executer() as UrlTree;
    expect(resultat.toString()).toBe('/login?returnUrl=%2Freservations');
  });

  it('autorise un utilisateur connecté', () => {
    const auth = TestBed.inject(AuthService);
    vi.spyOn(auth, 'estConnecte').mockReturnValue(true);
    expect(executer()).toBe(true);
  });
});
