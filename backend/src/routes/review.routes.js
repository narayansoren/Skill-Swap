import { Router } from 'express';
import {
  createReview,
  getReviewsForUser,
  getMyReviews,
  deleteReview,
} from '../controllers/review.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createReviewSchema } from '../validators/review.schema.js';

const router = Router();

router.use(protect);

router.post('/', validate(createReviewSchema), createReview);
router.get('/me', getMyReviews);
router.get('/user/:userId', getReviewsForUser);
router.delete('/:id', deleteReview);

export default router;
