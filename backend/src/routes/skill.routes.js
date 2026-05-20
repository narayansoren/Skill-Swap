import { Router } from 'express';
import {
  createSkill,
  getAllSkills,
  getSkillById,
  updateSkill,
  deleteSkill,
} from '../controllers/skill.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { adminOnly } from '../middleware/admin.middleware.js';

const router = Router();

router.get('/', getAllSkills);
router.get('/:id', getSkillById);

// Admin only
router.use(protect, adminOnly);
router.post('/', createSkill);
router.patch('/:id', updateSkill);
router.delete('/:id', deleteSkill);

export default router;
