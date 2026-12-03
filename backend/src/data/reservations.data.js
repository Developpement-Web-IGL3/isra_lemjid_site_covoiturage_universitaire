let reservations = [
  {
    id: 1,
    trajetId: 1,
    passager: 'Mehdi',
    passagerId: 5,
    nombrePlaces: 1,
    dateReservation: '2026-12-01T10:00:00.000Z',
  },
  // Les 2 places du trajet 4 sont prises : il apparaît "Complet"
  {
    id: 2,
    trajetId: 4,
    passager: 'Mehdi',
    passagerId: 5,
    nombrePlaces: 1,
    dateReservation: '2026-12-02T09:30:00.000Z',
  },
  {
    id: 3,
    trajetId: 4,
    passager: 'Yasmine',
    passagerId: 4,
    nombrePlaces: 1,
    dateReservation: '2026-12-02T14:15:00.000Z',
  },
];

let nextId = 4;

export const findAll = () => reservations;

export const findById = (id) => reservations.find((r) => r.id === id);

/** Nombre de places déjà réservées sur un trajet (en excluant éventuellement une réservation). */
export const placesReservees = (trajetId, exclureId = null) =>
  reservations
    .filter((r) => r.trajetId === trajetId && r.id !== exclureId)
    .reduce((total, r) => total + r.nombrePlaces, 0);

export const create = (data) => {
  const reservation = {
    id: nextId++,
    ...data,
    dateReservation: new Date().toISOString(),
  };
  reservations.push(reservation);
  return reservation;
};

export const update = (id, data) => {
  const index = reservations.findIndex((r) => r.id === id);
  if (index === -1) return null;
  reservations[index] = { ...reservations[index], ...data, id };
  return reservations[index];
};

export const remove = (id) => {
  const index = reservations.findIndex((r) => r.id === id);
  if (index === -1) return false;
  reservations.splice(index, 1);
  return true;
};

/** Supprime toutes les réservations d'un trajet (suppression en cascade). */
export const removeByTrajet = (trajetId) => {
  reservations = reservations.filter((r) => r.trajetId !== trajetId);
};
