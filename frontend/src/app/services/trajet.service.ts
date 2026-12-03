import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { finalize, tap } from 'rxjs';
import { Trajet, TrajetInput } from '../models/trajet.model';

/** Accès à l'API des trajets + état partagé (Signals). */
@Injectable({ providedIn: 'root' })
export class TrajetService {
  private http = inject(HttpClient);
  private url = '/api/trajets';

  private liste = signal<Trajet[]>([]);
  private enCours = signal(false);

  /** Liste en lecture seule pour les composants. */
  readonly trajets = this.liste.asReadonly();
  readonly chargement = this.enCours.asReadonly();

  /** Trajets triés par date de départ. */
  readonly trajetsTries = computed(() =>
    [...this.liste()].sort((a, b) => a.dateDepart.localeCompare(b.dateDepart)),
  );
  readonly totalPlacesLibres = computed(() =>
    this.liste().reduce((total, t) => total + t.placesRestantes, 0),
  );

  charger() {
    this.enCours.set(true);
    return this.http.get<Trajet[]>(this.url).pipe(
      tap((t) => this.liste.set(t)),
      finalize(() => this.enCours.set(false)),
    );
  }

  obtenir(id: number) {
    return this.http.get<Trajet>(`${this.url}/${id}`).pipe(tap((t) => this.remplacer(t)));
  }

  creer(data: TrajetInput) {
    return this.http
      .post<Trajet>(this.url, data)
      .pipe(tap((nouveau) => this.liste.update((l) => [...l, nouveau])));
  }

  modifier(id: number, data: TrajetInput) {
    return this.http.put<Trajet>(`${this.url}/${id}`, data).pipe(tap((maj) => this.remplacer(maj)));
  }

  supprimer(id: number) {
    return this.http
      .delete<void>(`${this.url}/${id}`)
      .pipe(tap(() => this.liste.update((l) => l.filter((t) => t.id !== id))));
  }

  /** Met à jour (ou ajoute) un trajet dans l'état local. */
  private remplacer(trajet: Trajet) {
    this.liste.update((l) =>
      l.some((t) => t.id === trajet.id)
        ? l.map((t) => (t.id === trajet.id ? trajet : t))
        : [...l, trajet],
    );
  }
}
