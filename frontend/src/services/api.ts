import HttpClient from '../utils/httpClient';

// API configuration
const API_BASE_URL = (globalThis as any).process?.env?.REACT_APP_API_URL || 'http://localhost:3000/api';

// Create HTTP client instance
let httpClient: HttpClient;

// Initialize API client (simplified without authentication)
export const initializeAPI = () => {
  httpClient = new HttpClient(API_BASE_URL);
  return httpClient;
};

// Get the HTTP client instance
export const getAPIClient = (): HttpClient => {
  if (!httpClient) {
    // Auto-initialize if not already done
    initializeAPI();
  }
  return httpClient;
};

// Dashboard API
export const dashboardAPI = {
  getOverview: (): Promise<any> =>
    httpClient.get('/admin/dashboard/overview'),

  getTeamData: (): Promise<any> =>
    httpClient.get('/admin/dashboard/team'),
};

// Users API
export const usersAPI = {
  getUsers: (params?: { page?: number; limit?: number; search?: string; role?: string }): Promise<any> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.role) queryParams.append('role', params.role);
    
    const queryString = queryParams.toString();
    return httpClient.get(`/admin/users${queryString ? `?${queryString}` : ''}`);
  },

  getUserById: (id: string): Promise<any> =>
    httpClient.get(`/admin/users/${id}`),

  createUser: (userData: any): Promise<any> =>
    httpClient.post('/admin/users', userData),

  updateUser: (id: string, userData: any): Promise<any> =>
    httpClient.put(`/admin/users/${id}`, userData),

  deleteUser: (id: string): Promise<any> =>
    httpClient.delete(`/admin/users/${id}`),
};

// Projects API
export const projectsAPI = {
  getProjects: (params?: { page?: number; limit?: number; search?: string; status?: string }): Promise<any> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.status) queryParams.append('status', params.status);
    
    const queryString = queryParams.toString();
    return httpClient.get(`/admin/projects${queryString ? `?${queryString}` : ''}`);
  },

  getProjectById: (id: string): Promise<any> =>
    httpClient.get(`/admin/projects/${id}`),

  createProject: (projectData: any): Promise<any> =>
    httpClient.post('/admin/projects', projectData),

  updateProject: (id: string, projectData: any): Promise<any> =>
    httpClient.put(`/admin/projects/${id}`, projectData),

  deleteProject: (id: string): Promise<any> =>
    httpClient.delete(`/admin/projects/${id}`),
};

// Customers API
export const customersAPI = {
  getCustomers: (params?: { page?: number; limit?: number; search?: string }): Promise<any> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    
    const queryString = queryParams.toString();
    return httpClient.get(`/admin/customers${queryString ? `?${queryString}` : ''}`);
  },

  getCustomerById: (id: string): Promise<any> =>
    httpClient.get(`/admin/customers/${id}`),

  createCustomer: (customerData: any): Promise<any> =>
    httpClient.post('/admin/customers', customerData),

  updateCustomer: (id: string, customerData: any): Promise<any> =>
    httpClient.put(`/admin/customers/${id}`, customerData),

  deleteCustomer: (id: string): Promise<any> =>
    httpClient.delete(`/admin/customers/${id}`),
};

// Export the HTTP client for direct use if needed
export { httpClient };

export default {
  dashboardAPI,
  usersAPI,
  projectsAPI,
  customersAPI,
};
