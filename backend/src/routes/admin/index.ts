import { Router } from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import projectRoutes from './projects';
import serviceRoutes from './services';
import customerRoutes from './customers';
import leadRoutes from './leads';
import taskRoutes from './tasks';
import goalRoutes from './goals';
import dashboardRoutes from './dashboard';
import activityRoutes from './activity';

const router: Router = Router();

// Admin routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/projects', projectRoutes);
router.use('/services', serviceRoutes);
router.use('/customers', customerRoutes);
router.use('/leads', leadRoutes);
router.use('/tasks', taskRoutes);
router.use('/goals', goalRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/activity', activityRoutes);

export default router;
