import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { StatutPlaces } from '../../directives/statut-places';
import { Reservation } from '../../models/reservation.model';
import { Trajet } from '../../models/trajet.model';
import { PlacesPipe } from '../../pipes/places-pipe';
import { PrixPipe } from '../../pipes/prix-pipe';
import { NotificationService } from '../../services/notification.service';
import { ReservationService } from '../../services/reservation.service';
import { TrajetService } from '../../services/trajet.service';

/** Tableau de bord administrateur (route protégée par authGuard + roleGuard). */
@Component({
  selector: 'app-admin',
  imports: [DatePipe, RouterLink, PrixPipe, PlacesPipe, StatutPlaces],
  templateUrl: './admin.html',
})
export class Admin implements OnInit {
  private trajetService = inject(TrajetService);
  private reservationService = inject(ReservationService);
  private notifications = inject(NotificationService);

  protected trajets = this.trajetService.trajetsTries;
  protected reservations = this.reservationService.reservations;

  protected trajetsParId = computed(
    () => new Map(this.trajetService.trajets().map((t) => [t.id, t] as const)),
  );

  protected stats = computed(() => {
    const trajets = this.trajetService.trajets();
    const places = trajets.reduce((s, t) => s + t.places, 0);
    const restantes = trajets.reduce((s, t) => s + t.placesRestantes, 0);
    const reservees = places - restantes;
    return {
      trajets: trajets.length,
      reservations: this.reservations().length,
      tauxRemplissage: places ? Math.round((reservees / places) * 100) : 0,
      chiffre: this.reservations().reduce(
        (s, r) => s + (this.trajetsParId().get(r.trajetId)?.prix ?? 0) * r.nombrePlaces,
        0,
      ),
    };
  });

  ngOnInit() {
    forkJoin([this.trajetService.charger(), this.reservationService.charger()]).subscribe();
  }

  supprimerTrajet(t: Trajet) {
    if (!confirm(`Supprimer le trajet #${t.id} et ses réservations ?`)) return;
    this.trajetService.supprimer(t.id).subscribe(() => {
      this.notifications.succes('Trajet supprimé');
      this.reservationService.charger().subscribe();
    });
  }

  supprimerReservation(r: Reservation) {
    if (!confirm(`Supprimer la réservation #${r.id} ?`)) return;
    this.reservationService
      .supprimer(r)
      .subscribe(() => this.notifications.succes('Réservation supprimée'));
  }
}
