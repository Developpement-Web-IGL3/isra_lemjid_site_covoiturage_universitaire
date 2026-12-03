import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { AuthResponse, LoginInput, RegisterInput, User } from '../models/user.model';

const STORAGE_KEY = 'covoit.session';

/** Lit la date d'expiration (en ms) contenue dans un JWT, ou null. */
export function expirationToken(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private url = '/api/auth';

  /** Session courante (token + utilisateur), persistée dans le localStorage. */
  private session = signal<AuthResponse | null>(this.lireSession());

  readonly user = computed(() => this.session()?.user ?? null);
  readonly token = computed(() => this.session()?.token ?? null);
  readonly estConnecte = computed(() => this.session() !== null);
  readonly estAdmin = computed(() => this.user()?.role === 'admin');

  login(data: LoginInput) {
    return this.http
      .post<AuthResponse>(`${this.url}/login`, data)
      .pipe(tap((res) => this.ouvrirSession(res)));
  }

  register(data: RegisterInput) {
    return this.http
      .post<AuthResponse>(`${this.url}/register`, data)
      .pipe(tap((res) => this.ouvrirSession(res)));
  }

  /**
   * Vérifie auprès de l'API que la session enregistrée est toujours valide
   * (appelé au démarrage). En cas de 401, errorInterceptor déconnecte l'utilisateur.
   */
  verifierSession() {
    const session = this.session();
    if (!session) return;
    this.http.get<User>(`${this.url}/me`).subscribe({
      next: (user) => {
        if (user.id !== session.user.id || user.email !== session.user.email) {
          this.logout();
          return;
        }
        this.ouvrirSession({ ...session, user });
      },
      error: () => {
        // 401 déjà traité par l'intercepteur ; si l'API est injoignable on garde la session
      },
    });
  }

  logout(redirection = true) {
    this.session.set(null);
    localStorage.removeItem(STORAGE_KEY);
    if (redirection) {
      this.router.navigate(['/login']);
    }
  }

  /** Vrai si l'utilisateur connecté est le propriétaire de la ressource ou un admin. */
  peutGerer(proprietaireId: number): boolean {
    const user = this.user();
    return !!user && (user.role === 'admin' || user.id === proprietaireId);
  }

  private ouvrirSession(res: AuthResponse) {
    this.session.set(res);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(res));
  }

  private lireSession(): AuthResponse | null {
    try {
      const brut = localStorage.getItem(STORAGE_KEY);
      if (!brut) return null;
      const session = JSON.parse(brut) as AuthResponse;
      const exp = expirationToken(session.token);
      if (exp !== null && exp < Date.now()) {
        localStorage.removeItem(STORAGE_KEY);
        return null;
      }
      return session;
    } catch {
      return null;
    }
  }
}
