import express, { Router } from 'express';
import { 
  getProjectServices, 
  createProjectService, 
  updateProjectService, 
  deleteProjectService,
  getAllServices,
  getServiceStats,
  searchServices,
  updateCatalogService,
  toggleCatalogServiceActive,
  deleteCatalogService
} from '../../controllers/adminServiceController';
import { authenticate, authorize } from '../../middleware/auth';

const router: Router = express.Router();

// Apply authentication and admin role requirement to all routes
router.use(authenticate);
router.use(authorize(['admin', 'manager']));

// Service routes
router.get('/', getAllServices);
router.get('/stats', getServiceStats);
router.get('/search', searchServices);
router.get('/project/:projectId', getProjectServices);
router.post('/', createProjectService);
router.put('/:id', updateProjectService);
router.delete('/:id', deleteProjectService);
router.put('/catalog/:serviceId', updateCatalogService);
router.patch('/catalog/:serviceId/active', toggleCatalogServiceActive);
router.delete('/catalog/:serviceId', deleteCatalogService);

export default router;
