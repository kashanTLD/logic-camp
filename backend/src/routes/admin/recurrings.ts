import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import { listRecurrings } from '../../controllers/adminRecurringController';

const router: Router = Router();

router.use(authenticate, authorize(['admin']));

router.get('/', listRecurrings);

export default router;
