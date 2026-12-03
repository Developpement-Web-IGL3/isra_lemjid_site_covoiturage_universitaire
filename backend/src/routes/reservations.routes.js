import { Router } from 'express';
import {
  getAll,
  getOne,
  createReservation,
  updateReservation,
  deleteReservation,
} from '../controllers/reservations.controller.js';
import { authentifier } from '../middleware/auth.js';

const router = Router();

// Toutes les routes de réservation nécessitent d'être connecté
router.use(authentifier);

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', createReservation);
router.put('/:id', updateReservation);
router.delete('/:id', deleteReservation);

export default router;
