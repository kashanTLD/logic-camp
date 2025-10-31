import { Router } from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import projectRoutes from './projects';
import serviceRoutes from './services';
import customerRoutes from './customers';
import taskRoutes from './tasks';
import dashboardRoutes from './dashboard';
import activityRoutes from './activity';
import businessDirectoryRoutes from './businessDirectories';
import upsellRoutes from './upsells';
import recurringRoutes from './recurrings';

const router: Router = Router();

// Admin routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/projects', projectRoutes);
router.use('/services', serviceRoutes);
router.use('/customers', customerRoutes);
router.use('/tasks', taskRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/activity', activityRoutes);
router.use('/business-directories', businessDirectoryRoutes);
router.use('/upsells', upsellRoutes);
router.use('/recurrings', recurringRoutes);

export default router;
