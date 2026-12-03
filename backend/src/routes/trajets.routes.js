import { Router } from 'express';
import {
  getAll,
  getOne,
  createTrajet,
  updateTrajet,
  deleteTrajet,
} from '../controllers/trajets.controller.js';
import { authentifier } from '../middleware/auth.js';

const router = Router();

// Lecture publique, écriture réservée aux utilisateurs connectés
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', authentifier, createTrajet);
router.put('/:id', authentifier, updateTrajet);
router.delete('/:id', authentifier, deleteTrajet);

export default router;
