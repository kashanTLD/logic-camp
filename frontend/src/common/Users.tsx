import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, Edit, Trash2, ChevronDown } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";
import TableSkeleton from "./TableSkeleton";
import AddEmployeeModal from "./AddEmployeeModal";

// Employee interface based on User model
interface Employee {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'tech' | 'sales' | 'support';
  designation: string;
  phone_number: string;
  department: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

interface UsersProps {
  Layout: React.ComponentType<{
    title: string;
    subtitle: string;
    userName: string;
    notificationCount: number;
    onNotificationClick: () => void;
    onProfileClick: () => void;
    children: React.ReactNode;
  }>;
  basePath: string; // e.g., "/admin" or "/tech"
  userName?: string;
  userRole?: string;
}

const Users: React.FC<UsersProps> = ({ 
  Layout, 
  basePath, 
  userName = "User"
}) => {
  const navigate = useNavigate();
  
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Mock data - in real app this would come from API
  const [employees, setEmployees] = useState<Employee[]>([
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
  ]);

  // Filter employees based on search and filters
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesSearch = !searchQuery || 
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.designation.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesRole = roleFilter === 'all' || emp.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || 
                           (statusFilter === 'active' && emp.is_active) ||
                           (statusFilter === 'inactive' && !emp.is_active);
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [employees, searchQuery, roleFilter, statusFilter]);

  // Get unique roles for filter dropdown
  const uniqueRoles = useMemo(() => {
    return [...new Set(employees.map(emp => emp.role))];
  }, [employees]);

  // Handle actions
  const handleAddEmployee = () => {
    setIsAddModalOpen(true);
  };

  const handleEmployeeAdded = (newEmployee: Employee) => {
    setEmployees(prev => [...prev, newEmployee]);
  };

  const handleEditEmployee = (id: string) => {
    navigate(`${basePath}/users/edit/${id}`);
  };

  const handleDeleteEmployee = async (id: string) => {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    
    try {
      setDeleteLoading(id);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEmployees(employees.filter(emp => emp._id !== id));
    } catch (error) {
      console.error('Error deleting employee:', error);
      alert('Failed to delete employee');
    } finally {
      setDeleteLoading(null);
    }
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  // Helper function to get role badge color
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      case 'manager': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'tech': return 'bg-parrot/20 text-parrot border border-parrot/30';
      case 'sales': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'support': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };

  return (
    <Layout
      title="Employee Management"
      subtitle="Manage team members and their roles"
      userName={userName}
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      {/* Page Header */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-parrot tracking-wide mb-2">All Employees</h1>
          <p className="text-cream/60">Manage your team members and their access</p>
        </div>
        <button
          onClick={handleAddEmployee}
          className="bg-parrot hover:bg-parrot/80 text-black font-medium px-6 py-3 rounded-xl transition-all duration-200 flex items-center gap-2 whitespace-nowrap"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Search and Filter Section */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={18} />
          <input
            type="text"
            placeholder="Search employees..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 border border-gray/30 rounded-xl pl-10 pr-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
          />
        </div>
        
        {/* Role Filter */}
        <div className="relative">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="appearance-none bg-black/40 border border-gray/30 rounded-xl px-4 py-3 pr-10 text-cream focus:ring-2 focus:ring-parrot focus:outline-none transition-all cursor-pointer"
          >
            <option value="all">All Roles</option>
            {uniqueRoles.map((role) => (
              <option key={role} value={role} className="bg-black text-cream">
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cream/50 pointer-events-none" size={18} />
        </div>
        
        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-black/40 border border-gray/30 rounded-xl px-4 py-3 pr-10 text-cream focus:ring-2 focus:ring-parrot focus:outline-none transition-all cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="active" className="bg-black text-cream">Active</option>
            <option value="inactive" className="bg-black text-cream">Inactive</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cream/50 pointer-events-none" size={18} />
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl backdrop-blur-md overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-7 gap-3 p-3 border-b border-gray/30 bg-gray/20">
          <div className="text-cream/90 font-medium text-sm">Name</div>
          <div className="text-cream/90 font-medium text-sm">Email</div>
          <div className="text-cream/90 font-medium text-sm">Role</div>
          <div className="text-cream/90 font-medium text-sm">Department</div>
          <div className="text-cream/90 font-medium text-sm">Phone</div>
          <div className="text-cream/90 font-medium text-sm">Status</div>
          <div className="text-cream/90 font-medium text-sm">Actions</div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-gray/20">
          {loading ? (
            <div className="p-8">
              <TableSkeleton rows={5} columns={7} />
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className="p-8 text-center text-cream/60">
              <p className="text-lg mb-2">No employees found</p>
              <p className="text-sm">Try adjusting your search criteria or add a new employee</p>
            </div>
          ) : (
            filteredEmployees.map((employee) => (
              <div 
                key={employee._id} 
                className="grid grid-cols-7 gap-3 p-3 hover:bg-gray/10 transition-all duration-200"
              >
                <div className="text-cream/90 font-medium text-sm">{employee.name}</div>
                <div className="text-cream/70 text-sm truncate" title={employee.email}>{employee.email}</div>
                <div>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(employee.role)}`}>
                    {employee.role.charAt(0).toUpperCase() + employee.role.slice(1)}
                  </span>
                </div>
                <div className="text-cream/70 text-sm">{employee.department}</div>
                <div className="text-cream/70 text-sm">{employee.phone_number}</div>
                <div>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    employee.is_active 
                      ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                      : 'bg-red-500/20 text-red-300 border border-red-500/30'
                  }`}>
                    {employee.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => handleEditEmployee(employee._id)}
                    className="bg-parrot/20 hover:bg-parrot/30 text-parrot border border-parrot/40 hover:border-parrot/60 px-2 py-1 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1"
                    title="Edit Employee"
                  >
                    <Edit size={12} />
                  </button>
                  <button
                    onClick={() => handleDeleteEmployee(employee._id)}
                    disabled={deleteLoading === employee._id}
                    className="bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 hover:border-red-500/60 px-2 py-1 rounded-lg text-xs font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                    title="Delete Employee"
                  >
                    {deleteLoading === employee._id ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <Trash2 size={12} />
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-parrot">{employees.length}</p>
          <p className="text-sm text-cream/70">Total Employees</p>
        </div>
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-300">{employees.filter(e => e.is_active).length}</p>
          <p className="text-sm text-cream/70">Active</p>
        </div>
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-300">{employees.filter(e => e.role === 'tech').length}</p>
          <p className="text-sm text-cream/70">Tech Team</p>
        </div>
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-yellow-300">{uniqueRoles.length}</p>
          <p className="text-sm text-cream/70">Departments</p>
        </div>
      </div>

      {/* Add Employee Modal */}
      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onEmployeeAdded={handleEmployeeAdded}
      />
    </Layout>
  );
};

export default Users;
