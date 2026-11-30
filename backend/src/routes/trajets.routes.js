import { Router } from 'express';
import {
  getAll,
  getOne,
  createTrajet,
  updateTrajet,
  deleteTrajet,
} from '../controllers/trajets.controller.js';

const router = Router();

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', createTrajet);
router.put('/:id', updateTrajet);
router.delete('/:id', deleteTrajet);

export default router;