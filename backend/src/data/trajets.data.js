let trajets = [
  {
    id: 1,
    depart: 'campus manar',
    arrivee: 'ariana',
    dateDepart: '2026-12-15T08:00:00',
    places: 3,
    prix: 3,
    conducteur: 'Sarra',
  },
  {
    id: 2,
    depart: 'fst',
    arrivee: 'rades',
    dateDepart: '2026-12-16T14:30:00',
    places: 2,
    prix: 5,
    conducteur: 'Ahmed',
  },
  {
    id: 3,
    depart: 'fst',
    arrivee: 'centre ville',
    dateDepart: '2026-12-17T07:15:00',
    places: 4,
    prix: 3,
    conducteur: 'Yasmine',
  },
];

let nextId = 4;

export const findAll = () => trajets;

export const findById = (id) => trajets.find((t) => t.id === id);

export const create = (data) => {
  const trajet = { id: nextId++, ...data };
  trajets.push(trajet);
  return trajet;
};

export const update = (id, data) => {
  const index = trajets.findIndex((t) => t.id === id);
  if (index === -1) return null;
  trajets[index] = { ...data, id };
  return trajets[index];
};

export const remove = (id) => {
  const index = trajets.findIndex((t) => t.id === id);
  if (index === -1) return false;
  trajets.splice(index, 1);
  return true;
};