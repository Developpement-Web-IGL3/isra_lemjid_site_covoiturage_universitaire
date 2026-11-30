let reservations = [
  {
    id: 1,
    trajetId: 1,
    passager: 'Mehdi',
    nombrePlaces: 1,
    dateReservation: '2026-12-01T10:00:00.000Z',
  },
];

let nextId = 2;

export const findAll = () => reservations;

export const findById = (id) => reservations.find((r) => r.id === id);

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
  reservations[index] = {
    ...data,
    id,
    dateReservation: reservations[index].dateReservation,
  };
  return reservations[index];
};

export const remove = (id) => {
  const index = reservations.findIndex((r) => r.id === id);
  if (index === -1) return false;
  reservations.splice(index, 1);
  return true;
};