# Architecture — COV'UNI

## Vue d'ensemble

```
Navigateur ──► Nginx (conteneur "frontend", port 4200→80)
                 ├── /            fichiers statiques Angular (SPA, fallback index.html)
                 └── /api/*  ──►  Express (conteneur "api", port 5000)
                                    ├── /api/auth          JWT (login, register, me)
                                    ├── /api/trajets       CRUD trajets
                                    ├── /api/reservations  CRUD réservations
                                    └── /swagger           Swagger UI (OpenAPI 3)
```

En développement, `ng serve` joue le rôle de Nginx : `proxy.conf.json` relaie `/api` vers `http://localhost:5000`.

## Modèle de données

```
Utilisateur (id, nom, email, role: etudiant|admin)
     │ 1
     │ conducteurId                    passagerId
     ▼ n                                   │
Trajet (id, depart, arrivee, dateDepart,   │
        places, prix, conducteur,          │
        placesRestantes*)                  │
     │ 1                                   │
     │ trajetId                            │
     ▼ n                                   │
Reservation (id, trajetId, passager, ◄─────┘
             nombrePlaces, dateReservation)

* calculé par l'API : places − somme des réservations
```

Suppression d'un trajet ⇒ suppression en cascade de ses réservations.

## Autorisations

| Action                          | Visiteur | Étudiant                  | Admin |
| ------------------------------- | -------- | ------------------------- | ----- |
| Voir les trajets                | ✅        | ✅                         | ✅     |
| Proposer un trajet              | ❌        | ✅                         | ✅     |
| Modifier / supprimer un trajet  | ❌        | ses trajets               | ✅     |
| Réserver                        | ❌        | ✅ (pas son propre trajet) | ✅     |
| Modifier / annuler réservation  | ❌        | ses réservations          | ✅     |
| Page `/admin`                   | ❌        | ❌                         | ✅     |

Côté Angular, ces règles sont appliquées par `authGuard`, `roleGuard` et `AuthService.peutGerer()`. Côté API, elles sont appliquées par le middleware `authentifier` et par les contrôleurs, puisque le frontend ne suffit pas à protéger les données.

## Flux d'état (Signals)

```
Composant ──appelle──► Service.creer() ──HttpClient──► API
                              │
                              └─ tap() : liste.update(...)   (signal privé)
                                              │
               trajets = liste.asReadonly()  ◄┘
               trajetsTries = computed(...)
                              │
Templates ◄── lecture des signals / computed ── re-rendu automatique (OnPush, zoneless)
```

Après une réservation, `ReservationService` recharge le trajet concerné pour mettre à jour `placesRestantes`. Toutes les pages qui l'affichent se mettent à jour automatiquement.

## Gestion des erreurs

- API : `{ erreurs: string[] }` (validation, 400) ou `{ message }` (401, 403, 404, 409, 500)
- Angular : `errorInterceptor` transforme l'erreur en message lisible, l'affiche en toast et déconnecte l'utilisateur sur un 401 (token expiré).
