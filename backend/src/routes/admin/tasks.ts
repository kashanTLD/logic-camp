import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
  assignTask,
  markTaskCompleted,
  addTimeEntry,
  getOverdueTasks
} from '../../controllers/adminTaskController';
import { authenticate, authorize } from '../../middleware/auth';

const router: Router = Router();

// All routes require admin authentication
router.use(authenticate, authorize(['admin']));

// Task CRUD operations
router.get('/', getTasks);
router.get('/stats', getTaskStats);
router.get('/overdue', getOverdueTasks);
router.get('/:id', getTaskById);
router.post('/', createTask);
router.put('/:id', updateTask);
router.put('/:id/assign', assignTask);
router.put('/:id/complete', markTaskCompleted);
router.put('/:id/time', addTimeEntry);
router.delete('/:id', deleteTask);

export default router;
