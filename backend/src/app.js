import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import openapi from './swagger/openapi.js';
import authRoutes from './routes/auth.routes.js';
import trajetsRoutes from './routes/trajets.routes.js';
import reservationsRoutes from './routes/reservations.routes.js';

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? '*' }));
app.use(express.json());

// Évite que req.body soit undefined quand aucun JSON n'est envoyé
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Documentation OpenAPI : /swagger (UI), /api-docs (alias) et /swagger.json (spécification brute)
app.get('/swagger.json', (req, res) => res.json(openapi));
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(openapi));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));

app.use('/api/auth', authRoutes);
app.use('/api/trajets', trajetsRoutes);
app.use('/api/reservations', reservationsRoutes);

// Route inconnue
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

// Gestion centralisée des erreurs (ex. : JSON mal écrit)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    message: status === 500 ? 'Erreur interne du serveur' : 'Requête invalide',
  });
});

export default app;
