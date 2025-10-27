import { Router } from 'express';
import { login, getMe, refreshToken } from '../controllers/authController';
import { authenticate } from '../middleware/auth';

const router: Router = Router();

// Public auth routes
router.post('/login', login);
router.post('/refresh', refreshToken);

// Protected auth routes
router.get('/me', authenticate, getMe);

export default router;
