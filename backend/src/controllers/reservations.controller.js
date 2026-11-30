import * as data from '../data/reservations.data.js';
import * as trajetsData from '../data/trajets.data.js';

function valider(body) {
  const erreurs = [];
  if (!Number.isInteger(body.trajetId)) {
    erreurs.push('trajetId doit être un entier');
  }
  if (!body.passager || typeof body.passager !== 'string') {
    erreurs.push('passager est requis');
  }
  if (!Number.isInteger(body.nombrePlaces) || body.nombrePlaces < 1) {
    erreurs.push('nombrePlaces doit être un entier supérieur ou égal à 1');
  }
  return erreurs;
}

// Vérifie que le trajet existe et qu'il a assez de places.
// Retourne un objet { status, message } en cas de problème, sinon null.
function verifierTrajet(body) {
  const trajet = trajetsData.findById(body.trajetId);
  if (!trajet) {
    return { status: 404, message: 'Trajet introuvable' };
  }
  if (body.nombrePlaces > trajet.places) {
    return {
      status: 400,
      message: `Il ne reste que ${trajet.places} place(s) sur ce trajet`,
    };
  }
  return null;
}

export const getAll = (req, res) => {
  res.json(data.findAll());
};

export const getOne = (req, res) => {
  const reservation = data.findById(Number(req.params.id));
  if (!reservation) {
    return res.status(404).json({ message: 'Réservation introuvable' });
  }
  res.json(reservation);
};

export const createReservation = (req, res) => {
  const erreurs = valider(req.body);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreurs });
  }
  const probleme = verifierTrajet(req.body);
  if (probleme) {
    return res.status(probleme.status).json({ message: probleme.message });
  }
  const { trajetId, passager, nombrePlaces } = req.body;
  const reservation = data.create({ trajetId, passager, nombrePlaces });
  res.status(201).json(reservation);
};

export const updateReservation = (req, res) => {
  const erreurs = valider(req.body);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreurs });
  }
  const probleme = verifierTrajet(req.body);
  if (probleme) {
    return res.status(probleme.status).json({ message: probleme.message });
  }
  const { trajetId, passager, nombrePlaces } = req.body;
  const reservation = data.update(Number(req.params.id), {
    trajetId,
    passager,
    nombrePlaces,
  });
  if (!reservation) {
    return res.status(404).json({ message: 'Réservation introuvable' });
  }
  res.json(reservation);
};

export const deleteReservation = (req, res) => {
  const supprime = data.remove(Number(req.params.id));
  if (!supprime) {
    return res.status(404).json({ message: 'Réservation introuvable' });
  }
  res.status(204).send();
};