import { Router } from 'express';
import {
  getGoals,
  getGoalById,
  createGoal,
  updateGoal,
  deleteGoal,
  getGoalStats,
  assignGoalToSupport,
  getGoalProgress
} from '../../controllers/adminGoalController';
import { authenticate, authorize } from '../../middleware/auth';

const router: Router = Router();

// All routes require admin authentication
router.use(authenticate, authorize(['admin']));

// Goal CRUD operations
router.get('/', getGoals);
router.get('/stats', getGoalStats);
router.get('/:id', getGoalById);
router.get('/:id/progress', getGoalProgress);
router.post('/', createGoal);
router.put('/:id', updateGoal);
router.put('/:id/assign', assignGoalToSupport);
router.delete('/:id', deleteGoal);

export default router;
