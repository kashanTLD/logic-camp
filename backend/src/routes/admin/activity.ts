import { Router } from 'express';
import {
  getActivityLogs,
  getActivityLogById,
  getEntityActivityLogs,
  getUserActivityLogs,
  getActivitySummary,
  getUserActivityStats,
  getRecentActivity,
  deleteActivityLog,
  bulkDeleteActivityLogs,
  purgeAllActivityLogs
} from '../../controllers/adminActivityController';
import { authenticate, authorize } from '../../middleware/auth';

const router: Router = Router();

// All routes require admin authentication
router.use(authenticate, authorize(['admin']));

// Activity log routes
router.get('/', getActivityLogs);
router.get('/recent', getRecentActivity);
router.get('/summary', getActivitySummary);
router.delete('/', purgeAllActivityLogs);
router.get('/:id', getActivityLogById);
router.get('/entity/:entityType/:entityId', getEntityActivityLogs);
router.get('/user/:userId', getUserActivityLogs);
router.get('/user/:userId/stats', getUserActivityStats);
router.delete('/:id', deleteActivityLog);
router.delete('/bulk/cleanup', bulkDeleteActivityLogs);

export default router;
