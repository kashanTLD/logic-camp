// Admin module services
import { customerApi, CustomerApiService } from './customerApi';
import { projectApi, ProjectApiService } from './projectApi';
import { goalApi, GoalApiService } from './goalApi';
import { taskApi, TaskApiService } from './taskApi';
import { serviceApi, ServiceApiService } from './serviceApi';
import { messageApi, MessageApiService, type MessageDisplay } from './messageApi';
import { userApi, UserApiService } from './userApi';
import { dashboardApi } from './dashboardApi';

// Re-export all services
export {
  customerApi,
  CustomerApiService,
  projectApi,
  ProjectApiService,
  goalApi,
  GoalApiService,
  taskApi,
  TaskApiService,
  serviceApi,
  ServiceApiService,
  messageApi,
  MessageApiService,
  userApi,
  UserApiService,
  dashboardApi
};

// Re-export types
export type { MessageDisplay };
