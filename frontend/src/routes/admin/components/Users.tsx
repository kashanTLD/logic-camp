import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../AdminLayout";
import { Search, Plus, Edit, Trash2 } from "lucide-react";

// Employee interface based on User model
interface Employee {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'tech' | 'sales' | 'support';
  designation: string;
  phone: string;
  department: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

const Users: React.FC = () => {
  const navigate = useNavigate();
  
  // State management
  const [activeTab, setActiveTab] = useState<'add' | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [employees, setEmployees] = useState<Employee[]>([
    {
      _id: '1',
      name: 'John Smith',
      email: 'john.smith@logiccamp.com',
      role: 'manager',
      designation: 'Project Manager',
      phone: '+92-321-1234567',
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
      phone: '+92-302-2345678',
      department: 'Technology',
      is_active: true,
      created_at: new Date('2024-02-01'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: '3',
      name: 'Mike Wilson',
      email: 'mike.wilson@logiccamp.com',
      role: 'sales',
      designation: 'Sales Executive',
      phone: '+92-345-3456789',
      department: 'Sales',
      is_active: true,
      created_at: new Date('2024-03-10'),
      updated_at: new Date('2024-10-15')
    },
    {
      _id: '4',
      name: 'Emily Davis',
      email: 'emily.davis@logiccamp.com',
      role: 'support',
      designation: 'Customer Support',
      phone: '+92-300-4567890',
      department: 'Support',
      is_active: true,
      created_at: new Date('2024-04-05'),
      updated_at: new Date('2024-10-12')
    },
    {
      _id: '5',
      name: 'David Brown',
      email: 'david.brown@logiccamp.com',
      role: 'tech',
      designation: 'UI/UX Designer',
      phone: '+92-333-5678901',
      department: 'Design',
      is_active: false,
      created_at: new Date('2024-05-20'),
      updated_at: new Date('2024-09-30')
    },
    {
      _id: '6',
      name: 'Lisa Anderson',
      email: 'lisa.anderson@logiccamp.com',
      role: 'admin',
      designation: 'System Administrator',
      phone: '+92-311-6789012',
      department: 'IT',
      is_active: true,
      created_at: new Date('2024-06-15'),
      updated_at: new Date('2024-10-22')
    }
  ]);

  // Filter employees based on search
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.phone.includes(searchQuery)
  );

  // Handle actions
  const handleEdit = (employeeId: string) => {
    navigate(`/admin/users/edit/${employeeId}`);
  };

  const handleDelete = (employeeId: string) => {
    setEmployees(prev => prev.filter(emp => emp._id !== employeeId));
  };

  const handleAddEmployee = () => {
    navigate('/admin/users/add');
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  // Get role badge color
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      case 'manager': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'tech': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'sales': return 'bg-purple-500/20 text-purple-300 border border-purple-500/30';
      case 'support': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };

  return (
    <AdminLayout
      title="Users & Employees"
      subtitle="Manage users and employee accounts"
      userName="Admin"
      notificationCount={2}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="h-full flex flex-col">
        {/* Action Buttons */}
        <div className="mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => {
                setActiveTab('add');
                handleAddEmployee();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'add'
                  ? 'bg-parrot text-black'
                  : 'bg-black/40 text-white/70 border border-gray/40 hover:text-white hover:bg-gray/20'
              }`}
            >
              <Plus size={16} />
              Add Employee
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'all'
                  ? 'bg-parrot text-black'
                  : 'bg-black/40 text-white/70 border border-gray/40 hover:text-white hover:bg-gray/20'
              }`}
            >
              All Employees
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                placeholder="Search bar"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              />
            </div>
            <button className="bg-black/40 border border-gray/30 text-white/70 hover:text-white hover:bg-gray/20 px-6 py-3 rounded-lg font-medium transition-all duration-200">
              Filter
            </button>
          </div>
        </div>

        {/* Employees Table */}
        <div className="flex-1 bg-black/40 border border-gray/40 rounded-lg backdrop-blur-md overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-7 gap-6 p-4 border-b border-gray/30 bg-gray/20">
            <div className="text-white/90 font-medium text-sm">Name</div>
            <div className="text-white/90 font-medium text-sm">Email</div>
            <div className="text-white/90 font-medium text-sm text-center">Role</div>
            <div className="text-white/90 font-medium text-sm">Designation</div>
            <div className="text-white/90 font-medium text-sm">Phone Number</div>
            <div className="text-white/90 font-medium text-sm text-center">Status</div>
            <div className="text-white/90 font-medium text-sm text-center">Actions</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray/20 overflow-y-auto chat-scrollbar" style={{ maxHeight: 'calc(100vh - 300px)' }}>
            {filteredEmployees.length > 0 ? filteredEmployees.map((employee) => (
              <div 
                key={employee._id} 
                className="grid grid-cols-7 gap-6 p-4 hover:bg-gray/10 transition-all duration-200 items-center"
              >
                <div className="text-white/90 font-medium">{employee.name}</div>
                <div className="text-white/70 break-all">{employee.email}</div>
                <div className="flex justify-center">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getRoleBadgeColor(employee.role)}`}>
                    {employee.role.charAt(0).toUpperCase() + employee.role.slice(1)}
                  </span>
                </div>
                <div className="text-white/70">{employee.designation}</div>
                <div className="text-white/70 font-mono text-sm">{employee.phone}</div>
                <div className="flex justify-center">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                    employee.is_active 
                      ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                      : 'bg-red-500/20 text-red-300 border border-red-500/30'
                  }`}>
                    {employee.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex gap-2 justify-center">
                  <button 
                    onClick={() => handleEdit(employee._id)}
                    className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-all"
                    title="Edit Employee"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(employee._id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                    title="Delete Employee"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-white/60">
                {searchQuery ? 'No employees found matching your search' : 'No employees found'}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Users;
