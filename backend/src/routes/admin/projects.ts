import { Router } from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getProjectStats,
  getProjectTeam,
  getProjectUpsells,
  getProjectServices,
  ensureProjectService,
  createUpsell,
  updateUpsell,
  deleteUpsell
} from '../../controllers/adminProjectController.clean';
import { authenticate, authorize } from '../../middleware/auth';
import {
  getProjectRecurrings,
  createProjectRecurring,
  updateProjectRecurring,
  deleteProjectRecurring
} from '../../controllers/projectRecurringController';

const router: Router = Router();

// All routes require admin authentication
router.use(authenticate, authorize(['admin']));

// Project CRUD operations
router.get('/', getProjects);
router.get('/stats', getProjectStats);
router.get('/:id', getProjectById);
router.get('/:id/team', getProjectTeam);
router.get('/:id/recurrings', getProjectRecurrings);
router.post('/:id/recurrings', createProjectRecurring);
router.patch('/:id/recurrings/:recurringId', updateProjectRecurring);
router.delete('/:id/recurrings/:recurringId', deleteProjectRecurring);
router.get('/:id/upsells', getProjectUpsells);
router.get('/:id/services', getProjectServices);
router.post('/:id/services/ensure', ensureProjectService);
router.post('/:id/upsells', createUpsell);
router.patch('/:id/upsells/:upsellId', updateUpsell);
router.delete('/:id/upsells/:upsellId', deleteUpsell);
router.post('/', createProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

export default router;
