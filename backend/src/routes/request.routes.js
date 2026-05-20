import { Router } from 'express';
import {
  create,
  getMine,
  getSent,
  getReceived,
  getById,
  accept,
  reject,
  cancel,
  complete,
} from '../controllers/request.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createRequestSchema } from '../validators/request.schema.js';

const router = Router();

router.use(protect);

router.post('/', validate(createRequestSchema), create);
router.get('/mine', getMine);
router.get('/sent', getSent);
router.get('/received', getReceived);
router.get('/:id', getById);
router.patch('/:id/accept', accept);
router.patch('/:id/reject', reject);
router.patch('/:id/cancel', cancel);
router.patch('/:id/complete', complete);

export default router;
