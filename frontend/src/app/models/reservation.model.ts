export interface Reservation {
  id: number;
  trajetId: number;
  passager: string;
  passagerId: number;
  nombrePlaces: number;
  dateReservation: string;
}

export type ReservationInput = Pick<Reservation, 'trajetId' | 'nombrePlaces'>;
