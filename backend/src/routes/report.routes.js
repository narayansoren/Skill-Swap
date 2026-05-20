import { Router } from 'express';
import {
  createReport,
  getMyReports,
  getAllReports,
  updateReport,
  deleteReport,
} from '../controllers/report.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { adminOnly } from '../middleware/admin.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createReportSchema } from '../validators/report.schema.js';

const router = Router();

router.use(protect);

router.post('/', validate(createReportSchema), createReport);
router.get('/mine', getMyReports);

// Admin only
router.get('/', adminOnly, getAllReports);
router.patch('/:id', adminOnly, updateReport);
router.delete('/:id', adminOnly, deleteReport);

export default router;
