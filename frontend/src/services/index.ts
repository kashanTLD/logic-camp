// Main services index - exports all API services organized by module

// Core API client
export { apiClient } from './api';
export type { ApiResponse } from './api';

// Admin module services
export * from './admin';

// Auth module services  
export * from './auth';

// Sales module services
export * from './sales';

// Tech module services
export * from './tech';

// Legacy exports for backward compatibility
// These re-export the services from their new locations
export { customerApi } from './admin/customerApi';
export { projectApi } from './admin/projectApi';
export { goalApi } from './admin/goalApi';
export { taskApi } from './admin/taskApi';
export { serviceApi } from './admin/serviceApi';
export { messageApi, type MessageDisplay } from './admin/messageApi';
export { dashboardApi } from './admin/dashboardApi';
export { authService } from './auth/authService';
