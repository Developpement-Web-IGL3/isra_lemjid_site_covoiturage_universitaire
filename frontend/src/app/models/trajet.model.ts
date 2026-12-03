export interface Trajet {
  id: number;
  depart: string;
  arrivee: string;
  /** Date ISO, ex. "2026-12-15T08:00:00" */
  dateDepart: string;
  places: number;
  prix: number;
  conducteur: string;
  conducteurId: number;
  /** Calculé par l'API à partir des réservations */
  placesRestantes: number;
}

export type TrajetInput = Pick<Trajet, 'depart' | 'arrivee' | 'dateDepart' | 'places' | 'prix'>;
