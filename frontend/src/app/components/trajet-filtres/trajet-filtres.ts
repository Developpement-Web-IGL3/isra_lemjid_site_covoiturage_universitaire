import { Component, model } from '@angular/core';

/**
 * Barre de recherche des trajets.
 * Utilise model() : liaison bidirectionnelle à base de Signals ([(recherche)]="...").
 */
@Component({
  selector: 'app-trajet-filtres',
  template: `
    <div class="filtres carte">
      <label class="champ">
        <span>Rechercher une ville</span>
        <input
          type="search"
          placeholder="ex. FST, Ariana…"
          [value]="recherche()"
          (input)="recherche.set($any($event.target).value)"
        />
      </label>
      <label class="champ">
        <span>Trier par</span>
        <select [value]="tri()" (change)="tri.set($any($event.target).value)">
          <option value="date">Date de départ</option>
          <option value="prix">Prix croissant</option>
          <option value="places">Places restantes</option>
        </select>
      </label>
      <label class="case">
        <input
          type="checkbox"
          [checked]="disponiblesSeulement()"
          (change)="disponiblesSeulement.set($any($event.target).checked)"
        />
        Uniquement les trajets avec des places
      </label>
    </div>
  `,
})
export class TrajetFiltres {
  readonly recherche = model('');
  readonly tri = model<'date' | 'prix' | 'places'>('date');
  readonly disponiblesSeulement = model(false);
}
