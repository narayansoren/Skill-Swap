import { Router } from 'express';
import {
  getMySessions,
  getSessionById,
  updateSession,
  markComplete,
  deleteSession,
} from '../controllers/session.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

router.use(protect);

router.get('/mine', getMySessions);
router.get('/:id', getSessionById);
router.patch('/:id', updateSession);
router.patch('/:id/complete', markComplete);
router.delete('/:id', deleteSession);

export default router;
