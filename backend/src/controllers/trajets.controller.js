import * as data from '../data/trajets.data.js';

function valider(body) {
  const erreurs = [];
  if (!body.depart || typeof body.depart !== 'string') {
    erreurs.push('depart est requis');
  }
  if (!body.arrivee || typeof body.arrivee !== 'string') {
    erreurs.push('arrivee est requis');
  }
  if (!body.dateDepart || isNaN(Date.parse(body.dateDepart))) {
    erreurs.push('dateDepart doit être une date valide');
  }
  if (!Number.isInteger(body.places) || body.places < 1) {
    erreurs.push('places doit être un entier supérieur ou égal à 1');
  }
  if (typeof body.prix !== 'number' || body.prix < 0) {
    erreurs.push('prix doit être un nombre positif');
  }
  if (!body.conducteur || typeof body.conducteur !== 'string') {
    erreurs.push('conducteur est requis');
  }
  return erreurs;
}

export const getAll = (req, res) => {
  res.json(data.findAll());
};

export const getOne = (req, res) => {
  const trajet = data.findById(Number(req.params.id));
  if (!trajet) {
    return res.status(404).json({ message: 'Trajet introuvable' });
  }
  res.json(trajet);
};

export const createTrajet = (req, res) => {
  const erreurs = valider(req.body);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreurs });
  }
  const { depart, arrivee, dateDepart, places, prix, conducteur } = req.body;
  const trajet = data.create({ depart, arrivee, dateDepart, places, prix, conducteur });
  res.status(201).json(trajet);
};

export const updateTrajet = (req, res) => {
  const erreurs = valider(req.body);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreurs });
  }
  const { depart, arrivee, dateDepart, places, prix, conducteur } = req.body;
  const trajet = data.update(Number(req.params.id), {
    depart,
    arrivee,
    dateDepart,
    places,
    prix,
    conducteur,
  });
  if (!trajet) {
    return res.status(404).json({ message: 'Trajet introuvable' });
  }
  res.json(trajet);
};

export const deleteTrajet = (req, res) => {
  const supprime = data.remove(Number(req.params.id));
  if (!supprime) {
    return res.status(404).json({ message: 'Trajet introuvable' });
  }
  res.status(204).send();
};