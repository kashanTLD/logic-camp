import React, { useState, useEffect } from "react";
import AdminLayout from "../AdminLayout";
import CommonUsers from "../../../common/Users";
import { userApi } from "../../../services/admin";
import type { User, UserPayload } from "../../../types/user";

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data fallback - used when API fails
  const mockUsers: User[] = [
    {
      _id: '1',
      name: 'John Smith',
      email: 'john.smith@logiccamp.com',
      role: 'manager',
      designation: 'Project Manager',
      phone_number: '+92-321-1234567',
      department: 'Operations',
      is_active: true,
      created_at: new Date('2024-01-15'),
      updated_at: new Date('2024-10-20')
    },
    {
      _id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@logiccamp.com',
      role: 'tech',
      designation: 'Senior Developer',
      phone_number: '+92-302-2345678',
      department: 'Technology',
      is_active: true,
      created_at: new Date('2024-02-01'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: '3',
      name: 'Mike Chen',
      email: 'mike.chen@logiccamp.com',
      role: 'tech',
      designation: 'Full Stack Developer',
      phone_number: '+92-333-3456789',
      department: 'Technology',
      is_active: true,
      created_at: new Date('2024-03-10'),
      updated_at: new Date('2024-10-15')
    },
    {
      _id: '4',
      name: 'Emily Davis',
      email: 'emily.davis@logiccamp.com',
      role: 'support',
      designation: 'Customer Support Lead',
      phone_number: '+92-345-4567890',
      department: 'Customer Success',
      is_active: true,
      created_at: new Date('2024-04-05'),
      updated_at: new Date('2024-10-12')
    },
    {
      _id: '5',
      name: 'Alex Rodriguez',
      email: 'alex.rodriguez@logiccamp.com',
      role: 'sales',
      designation: 'Sales Manager',
      phone_number: '+92-356-5678901',
      department: 'Sales',
      is_active: false,
      created_at: new Date('2024-05-20'),
      updated_at: new Date('2024-09-30')
    }
  ];

  // Load users from API
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await userApi.getUsers({
        limit: 100 // Get all users for now
      });
      
      if (response.success && response.data && response.data.users) {
        setUsers(response.data.users);
      } else {
        throw new Error(response.message || 'Failed to load users');
      }
    } catch (error: any) {
      console.error('Error loading users:', error);
      setError(error.message || 'Failed to load users');
      // Use mock data as fallback
      setUsers(mockUsers);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (userData: UserPayload): Promise<void> => {
    const response = await userApi.createUser(userData);
    if (!response.success) {
      throw new Error(response.message || 'Failed to create user');
    }
  };


  const handleDeleteUser = async (id: string): Promise<void> => {
    const response = await userApi.deleteUser(id);
    if (!response.success) {
      throw new Error(response.message || 'Failed to delete user');
    }
  };

  const handleRefreshUsers = async (): Promise<void> => {
    await loadUsers();
  };

  return (
    <CommonUsers
      users={users}
      loading={loading}
      error={error}
      onAddUser={handleAddUser}
      onDeleteUser={handleDeleteUser}
      onRefreshUsers={handleRefreshUsers}
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin"
      userRole="admin"
    />
  );
};

export default AdminUsers;
