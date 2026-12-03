let trajets = [
  {
    id: 1,
    depart: 'Campus El Manar',
    arrivee: 'Ariana',
    dateDepart: '2026-12-15T08:00:00',
    places: 3,
    prix: 3,
    conducteur: 'Sarra',
    conducteurId: 2,
  },
  {
    id: 2,
    depart: 'FST',
    arrivee: 'Radès',
    dateDepart: '2026-12-16T14:30:00',
    places: 2,
    prix: 5,
    conducteur: 'Ahmed',
    conducteurId: 3,
  },
  {
    id: 3,
    depart: 'FST',
    arrivee: 'Centre-ville',
    dateDepart: '2026-12-17T07:15:00',
    places: 4,
    prix: 3,
    conducteur: 'Yasmine',
    conducteurId: 4,
  },
  {
    // Trajet complet (toutes les places sont réservées) : sert à illustrer le filtre
    // "Uniquement les trajets avec des places"
    id: 4,
    depart: 'INSAT',
    arrivee: 'La Marsa',
    dateDepart: '2026-12-18T17:00:00',
    places: 2,
    prix: 4,
    conducteur: 'Ahmed',
    conducteurId: 3,
  },
];

let nextId = 5;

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
  trajets[index] = { ...trajets[index], ...data, id };
  return trajets[index];
};

export const remove = (id) => {
  const index = trajets.findIndex((t) => t.id === id);
  if (index === -1) return false;
  trajets.splice(index, 1);
  return true;
};
