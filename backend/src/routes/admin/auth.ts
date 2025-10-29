import { Router } from 'express';
import { register, login, refreshToken, getMe } from '../../controllers/authController';
import { authenticate, authorize } from '../../middleware/auth';

const router: Router = Router();

// Public admin auth routes (no authentication required)
router.post('/login', login);
router.post('/refresh', refreshToken);

// Protected admin auth routes (require admin authentication)
router.post('/register', authenticate, authorize(['admin']), register);
router.get('/profile', authenticate, getMe);
router.post('/logout', authenticate, (req, res) => {
  // Simple logout - just return success since we're using stateless JWT
  res.json({ success: true, message: 'Logged out successfully' });
});

export default router;
