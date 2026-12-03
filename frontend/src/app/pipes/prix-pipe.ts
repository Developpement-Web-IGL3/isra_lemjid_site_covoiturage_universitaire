import { Pipe, PipeTransform } from '@angular/core';

/**
 * Formate un prix en dinars tunisiens.
 * {{ 3 | prix }}      -> "3,000 DT"
 * {{ 3 | prix: 2 }}   -> "6,000 DT" (prix × nombre de places)
 * {{ 0 | prix }}      -> "Gratuit"
 */
@Pipe({ name: 'prix' })
export class PrixPipe implements PipeTransform {
  transform(valeur: number | null | undefined, quantite = 1): string {
    if (valeur === null || valeur === undefined || isNaN(valeur)) {
      return '—';
    }
    const total = valeur * quantite;
    if (total === 0) {
      return 'Gratuit';
    }
    const formate = new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    }).format(total);
    // Intl utilise une espace insécable étroite comme séparateur de milliers
    return `${formate.replace(/\u202f|\u00a0/g, ' ')} DT`;
  }
}
