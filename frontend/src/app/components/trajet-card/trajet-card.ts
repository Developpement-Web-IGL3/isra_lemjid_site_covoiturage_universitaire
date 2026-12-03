import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatutPlaces } from '../../directives/statut-places';
import { Trajet } from '../../models/trajet.model';
import { DateRelativePipe } from '../../pipes/date-relative-pipe';
import { PlacesPipe } from '../../pipes/places-pipe';
import { PrixPipe } from '../../pipes/prix-pipe';

/**
 * Carte d'un trajet (composant de présentation réutilisable).
 * Communication parent <-> enfant avec @Input / @Output.
 */
@Component({
  selector: 'app-trajet-card',
  imports: [RouterLink, DatePipe, PrixPipe, PlacesPipe, DateRelativePipe, StatutPlaces],
  templateUrl: './trajet-card.html',
})
export class TrajetCard {
  @Input({ required: true }) trajet!: Trajet;
  /** Affiche les boutons Modifier / Supprimer (conducteur ou admin). */
  @Input() gerable = false;

  @Output() supprimer = new EventEmitter<Trajet>();
  @Output() modifier = new EventEmitter<Trajet>();

  get passe(): boolean {
    return new Date(this.trajet.dateDepart).getTime() < Date.now();
  }
}
