import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import {
  listDirectories,
  getDirectory,
  createDirectory,
  updateDirectory,
  deleteDirectory,
} from '../../controllers/adminBusinessDirectoryController';

const router: Router = Router();

// Protect all routes for admin (can extend to manager/sales if needed later)
router.use(authenticate, authorize(['admin']));

router.get('/', listDirectories);
router.get('/:id', getDirectory);
router.post('/', createDirectory);
router.put('/:id', updateDirectory);
router.delete('/:id', deleteDirectory);

export default router;
