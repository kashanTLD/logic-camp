import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import { listUpsells } from '../../controllers/adminUpsellController';

const router: Router = Router();

router.use(authenticate, authorize(['admin']));

router.get('/', listUpsells);

export default router;
