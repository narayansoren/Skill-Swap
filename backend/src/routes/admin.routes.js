import { Router } from 'express';
import {
  getAnalytics,
  getAllUsers,
  blockUser,
  unblockUser,
  getAllRequests,
  getAdminReports,
  resolveReport,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/admin.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { adminOnly } from '../middleware/admin.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createCategorySchema, updateCategorySchema } from '../validators/category.schema.js';

const router = Router();

router.use(protect, adminOnly);

router.get('/analytics', getAnalytics);
router.get('/users', getAllUsers);
router.patch('/users/:id/block', blockUser);
router.patch('/users/:id/unblock', unblockUser);
router.get('/requests', getAllRequests);
router.get('/reports', getAdminReports);
router.patch('/reports/:id/resolve', resolveReport);
router.get('/categories', getCategories);
router.post('/categories', validate(createCategorySchema), createCategory);
router.patch('/categories/:id', validate(updateCategorySchema), updateCategory);
router.delete('/categories/:id', deleteCategory);

export default router;
