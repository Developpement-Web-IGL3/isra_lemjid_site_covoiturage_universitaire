const json = (ref) => ({ 'application/json': { schema: { $ref: ref } } });

const corps = (ref) => ({ required: true, content: json(ref) });

const idParam = (nom) => ({
  name: 'id',
  in: 'path',
  required: true,
  description: `Identifiant numérique ${nom}`,
  schema: { type: 'integer', example: 1 },
});

const reponse400Trajet = {
  description: 'Données invalides (la liste des erreurs est retournée)',
  content: json('#/components/schemas/ErreursValidation'),
};

const reponse400Reservation = {
  description:
    'Données invalides, ou nombre de places demandé supérieur aux places restantes du trajet',
  content: {
    'application/json': {
      schema: {
        oneOf: [
          { $ref: '#/components/schemas/ErreursValidation' },
          { $ref: '#/components/schemas/Erreur' },
        ],
      },
    },
  },
};

const reponse404 = (description) => ({
  description,
  content: json('#/components/schemas/Erreur'),
});

const proprietesTrajet = {
  depart: { type: 'string', example: 'Tunis' },
  arrivee: { type: 'string', example: 'Sousse' },
  dateDepart: {
    type: 'string',
    format: 'date-time',
    example: '2026-12-15T08:00:00',
  },
  places: { type: 'integer', minimum: 1, example: 3 },
  prix: { type: 'number', minimum: 0, example: 12 },
  conducteur: { type: 'string', example: 'Sarra' },
};

const proprietesReservation = {
  trajetId: { type: 'integer', example: 1 },
  passager: { type: 'string', example: 'Mehdi' },
  nombrePlaces: { type: 'integer', minimum: 1, example: 1 },
};

const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'API Covoiturage',
    version: '1.0.0',
    description:
      'API REST de gestion de covoiturage : trajets proposés par des conducteurs et réservations faites par des passagers.',
  },
  servers: [{ url: 'http://localhost:5000', description: 'Serveur local' }],
  tags: [
    { name: 'Trajets', description: 'Gestion des trajets proposés' },
    { name: 'Réservations', description: 'Gestion des réservations de places' },
  ],
  paths: {
    '/api/trajets': {
      get: {
        tags: ['Trajets'],
        summary: 'Lister les trajets',
        description: 'Retourne la liste de tous les trajets.',
        responses: {
          200: {
            description: 'Liste des trajets',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Trajet' },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Trajets'],
        summary: 'Créer un trajet',
        description: 'Crée un nouveau trajet. Tous les champs sont obligatoires.',
        requestBody: corps('#/components/schemas/TrajetInput'),
        responses: {
          201: {
            description: 'Trajet créé',
            content: json('#/components/schemas/Trajet'),
          },
          400: reponse400Trajet,
        },
      },
    },
    '/api/trajets/{id}': {
      get: {
        tags: ['Trajets'],
        summary: 'Obtenir un trajet',
        description: 'Retourne un trajet à partir de son identifiant.',
        parameters: [idParam('du trajet')],
        responses: {
          200: {
            description: 'Le trajet demandé',
            content: json('#/components/schemas/Trajet'),
          },
          404: reponse404('Trajet introuvable'),
        },
      },
      put: {
        tags: ['Trajets'],
        summary: 'Modifier un trajet',
        description:
          'Remplace toutes les informations du trajet. Tous les champs sont obligatoires.',
        parameters: [idParam('du trajet')],
        requestBody: corps('#/components/schemas/TrajetInput'),
        responses: {
          200: {
            description: 'Trajet modifié',
            content: json('#/components/schemas/Trajet'),
          },
          400: reponse400Trajet,
          404: reponse404('Trajet introuvable'),
        },
      },
      delete: {
        tags: ['Trajets'],
        summary: 'Supprimer un trajet',
        description: 'Supprime définitivement un trajet.',
        parameters: [idParam('du trajet')],
        responses: {
          204: { description: 'Trajet supprimé (aucun contenu retourné)' },
          404: reponse404('Trajet introuvable'),
        },
      },
    },
    '/api/reservations': {
      get: {
        tags: ['Réservations'],
        summary: 'Lister les réservations',
        description: 'Retourne la liste de toutes les réservations.',
        responses: {
          200: {
            description: 'Liste des réservations',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Reservation' },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Réservations'],
        summary: 'Créer une réservation',
        description:
          'Réserve des places sur un trajet. Le trajet doit exister et avoir assez de places. La date de réservation est ajoutée automatiquement.',
        requestBody: corps('#/components/schemas/ReservationInput'),
        responses: {
          201: {
            description: 'Réservation créée',
            content: json('#/components/schemas/Reservation'),
          },
          400: reponse400Reservation,
          404: reponse404('Le trajet indiqué est introuvable'),
        },
      },
    },
    '/api/reservations/{id}': {
      get: {
        tags: ['Réservations'],
        summary: 'Obtenir une réservation',
        description: 'Retourne une réservation à partir de son identifiant.',
        parameters: [idParam('de la réservation')],
        responses: {
          200: {
            description: 'La réservation demandée',
            content: json('#/components/schemas/Reservation'),
          },
          404: reponse404('Réservation introuvable'),
        },
      },
      put: {
        tags: ['Réservations'],
        summary: 'Modifier une réservation',
        description:
          'Remplace les informations de la réservation (le trajet doit exister et avoir assez de places).',
        parameters: [idParam('de la réservation')],
        requestBody: corps('#/components/schemas/ReservationInput'),
        responses: {
          200: {
            description: 'Réservation modifiée',
            content: json('#/components/schemas/Reservation'),
          },
          400: reponse400Reservation,
          404: reponse404('Réservation ou trajet introuvable'),
        },
      },
      delete: {
        tags: ['Réservations'],
        summary: 'Supprimer une réservation',
        description: 'Annule et supprime une réservation.',
        parameters: [idParam('de la réservation')],
        responses: {
          204: { description: 'Réservation supprimée (aucun contenu retourné)' },
          404: reponse404('Réservation introuvable'),
        },
      },
    },
  },
  components: {
    schemas: {
      Trajet: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          ...proprietesTrajet,
        },
      },
      TrajetInput: {
        type: 'object',
        required: [
          'depart',
          'arrivee',
          'dateDepart',
          'places',
          'prix',
          'conducteur',
        ],
        properties: proprietesTrajet,
      },
      Reservation: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          ...proprietesReservation,
          dateReservation: {
            type: 'string',
            format: 'date-time',
            example: '2026-12-01T10:00:00.000Z',
          },
        },
      },
      ReservationInput: {
        type: 'object',
        required: ['trajetId', 'passager', 'nombrePlaces'],
        properties: proprietesReservation,
      },
      Erreur: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Trajet introuvable' },
        },
      },
      ErreursValidation: {
        type: 'object',
        properties: {
          erreurs: {
            type: 'array',
            items: { type: 'string' },
            example: ['depart est requis', 'prix doit être un nombre positif'],
          },
        },
      },
    },
  },
};

export default openapi;