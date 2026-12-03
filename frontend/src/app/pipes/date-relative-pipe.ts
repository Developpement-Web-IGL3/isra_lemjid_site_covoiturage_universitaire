import { Pipe, PipeTransform } from '@angular/core';

/**
 * Affiche une date de façon relative : "dans 3 jours", "demain", "il y a 2 h"...
 * Le second paramètre (date de référence) sert surtout aux tests.
 */
@Pipe({ name: 'dateRelative' })
export class DateRelativePipe implements PipeTransform {
  transform(valeur: string | Date | null | undefined, reference: Date = new Date()): string {
    if (!valeur) return '';
    const date = new Date(valeur);
    if (isNaN(date.getTime())) return '';

    const minutes = Math.round((date.getTime() - reference.getTime()) / 60000);
    const futur = minutes >= 0;
    const abs = Math.abs(minutes);
    const formuler = (texte: string) => (futur ? `dans ${texte}` : `il y a ${texte}`);

    if (abs < 1) return "à l'instant";
    if (abs < 60) return formuler(`${abs} min`);
    const heures = Math.round(abs / 60);
    if (heures < 24) return formuler(`${heures} h`);
    const jours = Math.round(heures / 24);
    if (jours === 1) return futur ? 'demain' : 'hier';
    if (jours < 30) return formuler(`${jours} jours`);
    const mois = Math.round(jours / 30);
    return formuler(`${mois} mois`);
  }
}
