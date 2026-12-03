import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TrajetCard } from '../../components/trajet-card/trajet-card';
import { TrajetFiltres } from '../../components/trajet-filtres/trajet-filtres';
import { Trajet } from '../../models/trajet.model';
import { PlacesPipe } from '../../pipes/places-pipe';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { TrajetService } from '../../services/trajet.service';

@Component({
  selector: 'app-trajet-list',
  imports: [TrajetCard, TrajetFiltres, RouterLink, PlacesPipe],
  templateUrl: './trajet-list.html',
})
export class TrajetList implements OnInit {
  private trajetService = inject(TrajetService);
  private notifications = inject(NotificationService);
  private router = inject(Router);
  protected auth = inject(AuthService);

  protected chargement = this.trajetService.chargement;
  protected totalPlaces = this.trajetService.totalPlacesLibres;
  protected erreur = signal(false);

  // État des filtres (liés en bidirectionnel au composant TrajetFiltres)
  protected recherche = signal('');
  protected tri = signal<'date' | 'prix' | 'places'>('date');
  protected disponiblesSeulement = signal(false);

  /** Liste filtrée + triée, recalculée automatiquement quand un Signal change. */
  protected trajetsAffiches = computed(() => {
    const terme = this.recherche().trim().toLowerCase();
    let liste = this.trajetService.trajets().filter(
      (t) =>
        !terme ||
        t.depart.toLowerCase().includes(terme) ||
        t.arrivee.toLowerCase().includes(terme) ||
        t.conducteur.toLowerCase().includes(terme),
    );
    if (this.disponiblesSeulement()) {
      liste = liste.filter((t) => t.placesRestantes > 0);
    }
    const comparateurs: Record<string, (a: Trajet, b: Trajet) => number> = {
      date: (a, b) => a.dateDepart.localeCompare(b.dateDepart),
      prix: (a, b) => a.prix - b.prix,
      places: (a, b) => b.placesRestantes - a.placesRestantes,
    };
    return [...liste].sort(comparateurs[this.tri()]);
  });

  ngOnInit() {
    this.charger();
  }

  charger() {
    this.erreur.set(false);
    this.trajetService.charger().subscribe({ error: () => this.erreur.set(true) });
  }

  peutGerer(trajet: Trajet) {
    return this.auth.peutGerer(trajet.conducteurId);
  }

  onModifier(trajet: Trajet) {
    this.router.navigate(['/trajets', trajet.id, 'modifier']);
  }

  onSupprimer(trajet: Trajet) {
    const ok = confirm(
      `Supprimer le trajet ${trajet.depart} → ${trajet.arrivee} ? Les réservations associées seront annulées.`,
    );
    if (!ok) return;
    this.trajetService.supprimer(trajet.id).subscribe(() => {
      this.notifications.succes('Trajet supprimé');
    });
  }

  reinitialiser() {
    this.recherche.set('');
    this.disponiblesSeulement.set(false);
  }
}
