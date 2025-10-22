import { Router } from 'express';
import {
  getDashboardOverview,
  getRevenueAnalytics,
  getPerformanceMetrics,
  getActivityAnalytics,
  getSystemHealth,
  getTeamPerformance
} from '../../controllers/adminDashboardController';
import { authenticate, authorize } from '../../middleware/auth';

const router: Router = Router();

// All routes require admin authentication
router.use(authenticate, authorize(['admin']));

// Dashboard analytics routes
router.get('/overview', getDashboardOverview);
router.get('/revenue', getRevenueAnalytics);
router.get('/performance', getPerformanceMetrics);
router.get('/activity', getActivityAnalytics);
router.get('/health', getSystemHealth);
router.get('/team', getTeamPerformance);

export default router;
