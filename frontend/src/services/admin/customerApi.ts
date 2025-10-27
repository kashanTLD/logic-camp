import { apiClient } from '../api';
import type { ApiResponse } from '../api';
import type { Customer, CustomerPayload, CustomersResponse, CustomerResponse } from '../../types/customer';

export class CustomerApiService {
  private basePath = '/admin/customers';

  // Get all customers with pagination and filters
  async getCustomers(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  }): Promise<ApiResponse<CustomersResponse>> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `${this.basePath}?${queryString}` : this.basePath;
    
    return apiClient.get<CustomersResponse>(endpoint);
  }

  // Get customer by ID
  async getCustomerById(id: string): Promise<ApiResponse<CustomerResponse>> {
    return apiClient.get<CustomerResponse>(`${this.basePath}/${id}`);
  }

  // Create new customer
  async createCustomer(customerData: CustomerPayload): Promise<ApiResponse<{ customer: Customer }>> {
    return apiClient.post<{ customer: Customer }>(this.basePath, customerData);
  }

  // Update existing customer
  async updateCustomer(id: string, customerData: Partial<CustomerPayload>): Promise<ApiResponse<{ customer: Customer }>> {
    return apiClient.put<{ customer: Customer }>(`${this.basePath}/${id}`, customerData);
  }

  // Delete customer
  async deleteCustomer(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.delete<{ message: string }>(`${this.basePath}/${id}`);
  }
}

export const customerApi = new CustomerApiService();
