import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { map, switchMap, tap } from 'rxjs';
import { Reservation, ReservationInput } from '../models/reservation.model';
import { TrajetService } from './trajet.service';

/** Accès à l'API des réservations + état partagé (Signals). */
@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient);
  private trajetService = inject(TrajetService);
  private url = '/api/reservations';

  private liste = signal<Reservation[]>([]);
  readonly reservations = this.liste.asReadonly();

  charger(trajetId?: number) {
    const params = trajetId ? { trajetId } : undefined;
    return this.http
      .get<Reservation[]>(this.url, { params })
      .pipe(tap((r) => this.liste.set(r)));
  }

  obtenir(id: number) {
    return this.http.get<Reservation>(`${this.url}/${id}`);
  }

  creer(data: ReservationInput) {
    return this.http.post<Reservation>(this.url, data).pipe(
      tap((r) => this.liste.update((l) => [...l, r])),
      // Les places restantes du trajet ont changé : on rafraîchit le trajet
      switchMap((r) => this.trajetService.obtenir(r.trajetId).pipe(map(() => r))),
    );
  }

  modifier(id: number, data: ReservationInput) {
    return this.http.put<Reservation>(`${this.url}/${id}`, data).pipe(
      tap((maj) => this.liste.update((l) => l.map((r) => (r.id === id ? maj : r)))),
      switchMap((maj) => this.trajetService.obtenir(maj.trajetId)),
    );
  }

  supprimer(reservation: Reservation) {
    return this.http.delete<void>(`${this.url}/${reservation.id}`).pipe(
      tap(() => this.liste.update((l) => l.filter((r) => r.id !== reservation.id))),
      switchMap(() => this.trajetService.obtenir(reservation.trajetId)),
    );
  }
}
