import { Pipe, PipeTransform } from '@angular/core';

/** 0 -> "Complet", 1 -> "1 place", 3 -> "3 places" */
@Pipe({ name: 'places' })
export class PlacesPipe implements PipeTransform {
  transform(nombre: number | null | undefined, suffixe = ''): string {
    if (!nombre || nombre <= 0) return 'Complet';
    const mot = nombre === 1 ? 'place' : 'places';
    return suffixe ? `${nombre} ${mot} ${suffixe}` : `${nombre} ${mot}`;
  }
}
