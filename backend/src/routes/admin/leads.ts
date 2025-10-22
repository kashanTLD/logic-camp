import { Router } from 'express';
import {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  convertLead,
  getLeadStats,
  getHighPriorityLeads,
  assignLeadToAgent
} from '../../controllers/adminLeadController';
import { authenticate, authorize } from '../../middleware/auth';

const router: Router = Router();

// All routes require admin authentication
router.use(authenticate, authorize(['admin']));

// Lead CRUD operations
router.get('/', getLeads);
router.get('/stats', getLeadStats);
router.get('/high-priority', getHighPriorityLeads);
router.get('/:id', getLeadById);
router.post('/', createLead);
router.put('/:id', updateLead);
router.put('/:id/convert', convertLead);
router.put('/:id/assign', assignLeadToAgent);
router.delete('/:id', deleteLead);

export default router;
