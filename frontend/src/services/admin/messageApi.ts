import { apiClient } from '../api';
import type { ApiResponse } from '../api';

export interface Message {
  _id: string;
  sender_id: string;
  content: string;
  project_id?: string;
  mentions?: string[];
  is_pinned: boolean;
  is_deleted: boolean;
  has_attachment: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface MessageDisplay extends Message {
  sender_name?: string;
  sender_role?: string;
  sender_avatar?: string;
}

export interface MessagePayload {
  content: string;
  project_id?: string;
  mentions?: string[];
  is_pinned?: boolean;
}

export interface MessagesResponse {
  messages: MessageDisplay[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface MessageResponse {
  message: MessageDisplay;
}

export class MessageApiService {
  private basePath = '/admin/messages';

  // Get messages for a project
  async getProjectMessages(projectId: string, params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<MessagesResponse>> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    searchParams.append('project_id', projectId);

    const queryString = searchParams.toString();
    const endpoint = `${this.basePath}?${queryString}`;
    
    return apiClient.get<MessagesResponse>(endpoint);
  }

  // Create new message
  async createMessage(messageData: MessagePayload): Promise<ApiResponse<{ message: MessageDisplay }>> {
    return apiClient.post<{ message: MessageDisplay }>(this.basePath, messageData);
  }

  // Update existing message
  async updateMessage(id: string, messageData: Partial<MessagePayload>): Promise<ApiResponse<{ message: MessageDisplay }>> {
    return apiClient.put<{ message: MessageDisplay }>(`${this.basePath}/${id}`, messageData);
  }

  // Delete message
  async deleteMessage(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.delete<{ message: string }>(`${this.basePath}/${id}`);
  }
}

export const messageApi = new MessageApiService();
