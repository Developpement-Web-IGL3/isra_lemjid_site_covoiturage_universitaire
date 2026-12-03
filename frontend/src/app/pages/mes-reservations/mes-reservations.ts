import { Component, OnInit, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ReservationItem } from '../../components/reservation-item/reservation-item';
import { TrajetCard } from '../../components/trajet-card/trajet-card';
import { Reservation } from '../../models/reservation.model';
import { Trajet } from '../../models/trajet.model';
import { PrixPipe } from '../../pipes/prix-pipe';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { ReservationService } from '../../services/reservation.service';
import { TrajetService } from '../../services/trajet.service';

@Component({
  selector: 'app-mes-reservations',
  imports: [ReservationItem, TrajetCard, RouterLink, PrixPipe],
  templateUrl: './mes-reservations.html',
})
export class MesReservations implements OnInit {
  private trajetService = inject(TrajetService);
  private reservationService = inject(ReservationService);
  private notifications = inject(NotificationService);
  private router = inject(Router);
  protected auth = inject(AuthService);

  /** Index des trajets par id pour un accès rapide depuis le template. */
  protected trajetsParId = computed(
    () => new Map(this.trajetService.trajets().map((t) => [t.id, t] as const)),
  );

  protected mesReservations = computed(() =>
    this.reservationService.reservations().filter((r) => r.passagerId === this.auth.user()?.id),
  );

  protected mesTrajets = computed(() =>
    this.trajetService.trajetsTries().filter((t) => t.conducteurId === this.auth.user()?.id),
  );

  protected reservationsSurMesTrajets = computed(() => {
    const ids = new Set(this.mesTrajets().map((t) => t.id));
    return this.reservationService.reservations().filter((r) => ids.has(r.trajetId));
  });

  protected totalDepense = computed(() =>
    this.mesReservations().reduce(
      (total, r) => total + (this.trajetsParId().get(r.trajetId)?.prix ?? 0) * r.nombrePlaces,
      0,
    ),
  );

  ngOnInit() {
    forkJoin([this.trajetService.charger(), this.reservationService.charger()]).subscribe();
  }

  changerPlaces(e: { reservation: Reservation; nombrePlaces: number }) {
    this.reservationService
      .modifier(e.reservation.id, { trajetId: e.reservation.trajetId, nombrePlaces: e.nombrePlaces })
      .subscribe(() => this.notifications.succes('Réservation modifiée'));
  }

  annuler(r: Reservation) {
    if (!confirm('Annuler cette réservation ?')) return;
    this.reservationService.supprimer(r).subscribe(() => this.notifications.succes('Réservation annulée'));
  }

  modifierTrajet(t: Trajet) {
    this.router.navigate(['/trajets', t.id, 'modifier']);
  }

  supprimerTrajet(t: Trajet) {
    if (!confirm(`Supprimer le trajet ${t.depart} → ${t.arrivee} ?`)) return;
    this.trajetService.supprimer(t.id).subscribe(() => {
      this.notifications.succes('Trajet supprimé');
      this.reservationService.charger().subscribe();
    });
  }
}
