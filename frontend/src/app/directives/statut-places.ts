import { Directive, computed, input } from '@angular/core';

/**
 * Directive d'attribut : colore un élément selon le taux de remplissage d'un trajet.
 * <span [appStatutPlaces]="trajet.placesRestantes" [total]="trajet.places">...</span>
 */
@Directive({
  selector: '[appStatutPlaces]',
  host: {
    class: 'badge',
    '[class.badge-complet]': 'statut() === "complet"',
    '[class.badge-presque]': 'statut() === "presque"',
    '[class.badge-dispo]': 'statut() === "dispo"',
    '[attr.title]': 'titre()',
  },
})
export class StatutPlaces {
  readonly restantes = input.required<number>({ alias: 'appStatutPlaces' });
  readonly total = input<number>(0);

  readonly statut = computed(() => {
    const restantes = this.restantes();
    if (restantes <= 0) return 'complet';
    if (restantes === 1 || (this.total() > 0 && restantes / this.total() <= 0.34)) return 'presque';
    return 'dispo';
  });

  readonly titre = computed(
    () =>
      ({
        complet: 'Plus aucune place disponible',
        presque: 'Plus que quelques places !',
        dispo: 'Places disponibles',
      })[this.statut()],
  );
}
