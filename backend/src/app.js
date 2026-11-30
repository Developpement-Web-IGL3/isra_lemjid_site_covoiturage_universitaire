import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import openapi from './swagger/openapi.js';
import trajetsRoutes from './routes/trajets.routes.js';
import reservationsRoutes from './routes/reservations.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(openapi));

app.use('/api/trajets', trajetsRoutes);
app.use('/api/reservations', reservationsRoutes);

export default app;