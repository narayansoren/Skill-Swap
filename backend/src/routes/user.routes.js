import { Router } from 'express';
import {
  getMe,
  updateMe,
  uploadAvatar,
  getUserById,
  getAllUsers,
} from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { upload } from '../middleware/upload.middleware.js';

const router = Router();

router.use(protect);

router.get('/', getAllUsers);
router.get('/me', getMe);
router.patch('/me', updateMe);
router.post('/me/avatar', upload.single('avatar'), uploadAvatar);
router.get('/:id', getUserById);

export default router;
