# AGENTS.md — Guide pour les agents de code (IA)

Ce fichier décrit le projet **COV'UNI** (covoiturage universitaire) pour les assistants de code (Codex, Claude Code, Copilot…).
Pour la présentation générale et le lancement, voir [README.md](README.md).

## Aperçu

| Partie     | Techno                                   | Dossier     | Port |
| ---------- | ---------------------------------------- | ----------- | ---- |
| Frontend   | Angular 22 (standalone, Signals, zoneless, OnPush par défaut) | `frontend/` | 4200 |
| API        | Node.js 22, Express 5 (ES modules), JWT  | `backend/`  | 5000 |
| Doc API    | OpenAPI 3 / Swagger UI → `/swagger`      | `backend/src/swagger/openapi.js` | — |
| Déploiement| Docker multi-étapes + `docker-compose.yml` | racine    | — |

Les données de l'API sont **en mémoire** (`backend/src/data/*.data.js`) : elles sont réinitialisées à chaque redémarrage.

## Commandes

```bash
# Tout le projet
docker compose up --build

# API
cd backend && npm install && npm run dev        # nodemon, http://localhost:5000

# Frontend
cd frontend && npm install && npm start         # http://localhost:4200, proxy /api -> :5000
cd frontend && npm run build                    # doit passer sans erreur
cd frontend && npm run test:ci                  # Vitest, tous les tests doivent passer
```

Avant de considérer une tâche terminée : `npm run build` **et** `npm run test:ci` dans `frontend/` doivent réussir.

## Structure du frontend (`frontend/src/app/`)

- `models/` : interfaces TypeScript (`Trajet`, `Reservation`, `User`)
- `services/` : accès HTTP + état partagé en **Signals** (`signal` privé, exposé via `asReadonly()` / `computed`)
- `components/` : composants réutilisables de présentation (`TrajetCard`, `ReservationItem`, `TrajetFiltres`, `FieldError`, `Navbar`, `Toasts`)
- `pages/` : composants routés, chargés à la demande (`loadComponent`) dans `app.routes.ts`
- `guards/` : `authGuard`, `roleGuard` (`data.roles`), `guestGuard`
- `interceptors/` : `authInterceptor` (Bearer token), `errorInterceptor` (toasts + logout sur 401)
- `pipes/` : `prix`, `dateRelative`, `places`
- `directives/` : `appStatutPlaces`
- `validators/` : validateurs de formulaires réactifs personnalisés

Convention de nommage Angular 22 : fichiers `nom.ts` / `nom.html` / `nom.spec.ts`, classes sans suffixe `Component` (ex. `TrajetCard`).

## Règles de code — frontend

- Composants **standalone**, injection avec `inject()` (pas de constructeur pour la DI).
- L'application est **zoneless** et les composants sont **OnPush par défaut** : tout état affiché doit être un **Signal** (`signal`, `computed`, `input()`, `model()`). Un champ classique modifié après un appel HTTP ne sera **pas** rafraîchi.
  - Exception : `FieldError` utilise `ChangeDetectionStrategy.Eager` car l'état d'un formulaire (`touched`, `errors`) n'est pas un Signal.
- Templates : syntaxe `@if` / `@for (… ; track …)` / `@empty`, pas `*ngIf` / `*ngFor`.
- Formulaires : **réactifs** (`FormBuilder.nonNullable`), validateurs dans `validators/covoit-validators.ts`. Un validateur qui lit un `input()` doit être ajouté dans `ngOnInit` (les inputs ne sont pas disponibles dans le constructeur).
- Les appels HTTP passent par les services ; les composants ne font pas d'`HttpClient` direct. URLs relatives `/api/...` (proxy en dev, Nginx en Docker).
- Les erreurs HTTP sont déjà notifiées par `errorInterceptor` : ne pas rajouter de toast d'erreur dans les composants.
- Textes de l'interface, noms de variables métier et commentaires **en français**.
- Styles globaux dans `src/styles.scss` (variables CSS `--primaire` = violet `#6d28d9`). Budget de style par composant : 4 kB.

## Règles de code — API

- Architecture `routes/` → `controllers/` → `data/`, middleware d'auth dans `middleware/auth.js`.
- Erreurs de validation : `400 { erreurs: string[] }` ; autres erreurs : `{ message }` (401, 403, 404, 409).
- Écritures protégées par `authentifier` ; propriété vérifiée avec `peutModifier(user, proprietaireId)` (propriétaire ou admin).
- **Tout nouvel endpoint ou changement de contrat doit être documenté dans `swagger/openapi.js`** (description, paramètres, corps, codes de réponse) et reflété dans les modèles Angular.

## Tests

- Vitest via `ng test` (`describe` / `it` / `expect` / `vi` globaux).
- Services : `provideHttpClient()` + `provideHttpClientTesting()` + `HttpTestingController`.
- Composants : `fixture.componentRef.setInput(...)` puis `await fixture.whenStable()`.
- Ajouter ou mettre à jour un test pour chaque service, pipe, validateur ou composant modifié.

## Git

- Une branche par fonctionnalité : `feature/<nom>` ; intégration dans `main` par Pull Request.
- Messages de commit clairs, à l'impératif (ex. `Ajoute le filtre des trajets complets`).
- Ne jamais committer : `node_modules/`, `dist/`, `.angular/`, `.env` (seul `.env.example` est versionné), ni aucun secret.

## Comptes de test (API)

`admin@univ.tn` / `admin123` (admin), `sarra@univ.tn` / `sarra123`, `ahmed@univ.tn` / `ahmed123`, `yasmine@univ.tn` / `yasmine123`, `mehdi@univ.tn` / `mehdi123`.
