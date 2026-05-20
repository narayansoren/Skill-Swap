import { Router } from 'express';
import {
  getMyProfile,
  updateMyProfile,
  getProfileByUserId,
  getAllProfiles,
} from '../controllers/profile.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { updateProfileSchema } from '../validators/profile.schema.js';

const router = Router();

router.use(protect);

router.get('/', getAllProfiles);
router.get('/me', getMyProfile);
router.patch('/me', validate(updateProfileSchema), updateMyProfile);
router.get('/:userId', getProfileByUserId);

export default router;
