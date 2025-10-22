import React, { useState } from "react";
import AdminLayout from "../AdminLayout";
import { Search, Eye, Calendar, User, Database, Activity } from "lucide-react";

// Activity Log interface based on ActivityLog model
interface ActivityLog {
  _id: string;
  changed_by: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };
  entity_id: string;
  entity_type: string;
  action: 'create' | 'update' | 'delete' | 'view';
  old_data?: Record<string, any>;
  new_data?: Record<string, any>;
  created_at: Date;
}

const ActivityLogs: React.FC = () => {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAction, setFilterAction] = useState<string>('all');
  const [filterEntity, setFilterEntity] = useState<string>('all');
  const [activityLogs] = useState<ActivityLog[]>([
    {
      _id: '1',
      changed_by: {
        _id: 'user1',
        name: 'John Smith',
        email: 'john.smith@logiccamp.com',
        role: 'admin'
      },
      entity_id: 'user456',
      entity_type: 'users',
      action: 'create',
      new_data: { name: 'New Employee', role: 'tech', department: 'Engineering' },
      created_at: new Date()
    },
    {
      _id: '2',
      changed_by: {
        _id: 'user2',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@logiccamp.com',
        role: 'manager'
      },
      entity_id: 'project123',
      entity_type: 'projects',
      action: 'update',
      old_data: { status: 'in_progress', completion: 60 },
      new_data: { status: 'completed', completion: 100 },
      created_at: new Date()
    },
    {
      _id: '3',
      changed_by: {
        _id: 'user3',
        name: 'Mike Wilson',
        email: 'mike.wilson@logiccamp.com',
        role: 'sales'
      },
      entity_id: 'customer789',
      entity_type: 'customers',
      action: 'create',
      new_data: { name: 'Global Tech Inc', status: 'potential', contact: 'sales@globaltech.com' },
      created_at: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      _id: '4',
      changed_by: {
        _id: 'user4',
        name: 'Emily Davis',
        email: 'emily.davis@logiccamp.com',
        role: 'support'
      },
      entity_id: 'customer101',
      entity_type: 'customers',
      action: 'view',
      created_at: new Date(Date.now() - 1000 * 60 * 45)
    },
    {
      _id: '5',
      changed_by: {
        _id: 'user5',
        name: 'David Brown',
        email: 'david.brown@logiccamp.com',
        role: 'tech'
      },
      entity_id: 'task202',
      entity_type: 'tasks',
      action: 'update',
      old_data: { status: 'todo', assigned_to: null },
      new_data: { status: 'in_progress', assigned_to: 'user5' },
      created_at: new Date(Date.now() - 1000 * 60 * 60)
    },
    {
      _id: '6',
      changed_by: {
        _id: 'user1',
        name: 'John Smith',
        email: 'john.smith@logiccamp.com',
        role: 'admin'
      },
      entity_id: 'directory303',
      entity_type: 'business_directories',
      action: 'delete',
      old_data: { company: 'Outdated Corp', status: 'inactive' },
      created_at: new Date(Date.now() - 1000 * 60 * 90)
    }
  ]);

  // Filter logs based on search and filters
  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = 
      log.changed_by.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entity_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entity_id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesAction = filterAction === 'all' || log.action === filterAction;
    const matchesEntity = filterEntity === 'all' || log.entity_type === filterEntity;
    
    return matchesSearch && matchesAction && matchesEntity;
  });

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  // Get action badge color
  const getActionBadgeColor = (action: string) => {
    switch (action) {
      case 'create': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'update': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'delete': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      case 'view': return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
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

  // Format entity type for display
  const formatEntityType = (entityType: string) => {
    return entityType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  // Format date for display
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  // Get unique entity types for filter
  const entityTypes = [...new Set(activityLogs.map(log => log.entity_type))];

  return (
    <AdminLayout
      title="Activity Logs"
      subtitle="Monitor system activities and user actions"
      userName="Admin"
      notificationCount={2}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="h-full flex flex-col">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Activity className="text-green-400" size={20} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Total Activities</p>
                <p className="text-white font-semibold text-lg">{activityLogs.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <User className="text-blue-400" size={20} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Active Users</p>
                <p className="text-white font-semibold text-lg">
                  {new Set(activityLogs.map(log => log.changed_by._id)).size}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Database className="text-purple-400" size={20} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Entity Types</p>
                <p className="text-white font-semibold text-lg">{entityTypes.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <Calendar className="text-yellow-400" size={20} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Today's Activities</p>
                <p className="text-white font-semibold text-lg">
                  {activityLogs.filter(log => 
                    new Date(log.created_at).toDateString() === new Date().toDateString()
                  ).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-4">
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[300px] relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                placeholder="Search activities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              />
            </div>
            
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="bg-black/40 border border-gray/30 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-parrot focus:outline-none"
            >
              <option value="all">All Actions</option>
              <option value="create">Create</option>
              <option value="update">Update</option>
              <option value="delete">Delete</option>
              <option value="view">View</option>
            </select>
            
            <select
              value={filterEntity}
              onChange={(e) => setFilterEntity(e.target.value)}
              className="bg-black/40 border border-gray/30 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-parrot focus:outline-none"
            >
              <option value="all">All Entities</option>
              {entityTypes.map(type => (
                <option key={type} value={type}>{formatEntityType(type)}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Activity Logs Table */}
        <div className="flex-1 bg-black/40 border border-gray/40 rounded-lg backdrop-blur-md overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-7 gap-6 p-4 border-b border-gray/30 bg-gray/20">
            <div className="text-white/90 font-medium text-sm">User</div>
            <div className="text-white/90 font-medium text-sm">Action</div>
            <div className="text-white/90 font-medium text-sm">Entity Type</div>
            <div className="text-white/90 font-medium text-sm">Entity ID</div>
            <div className="text-white/90 font-medium text-sm">Role</div>
            <div className="text-white/90 font-medium text-sm">Timestamp</div>
            <div className="text-white/90 font-medium text-sm text-center">Details</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray/20 overflow-y-auto chat-scrollbar" style={{ maxHeight: 'calc(100vh - 400px)' }}>
            {filteredLogs.length > 0 ? filteredLogs.map((log) => (
              <div 
                key={log._id} 
                className="grid grid-cols-7 gap-6 p-4 hover:bg-gray/10 transition-all duration-200 items-center"
              >
                <div className="text-white/90">
                  <div className="font-medium">{log.changed_by.name}</div>
                  <div className="text-white/60 text-xs">{log.changed_by.email}</div>
                </div>
                
                <div className="flex justify-start">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getActionBadgeColor(log.action)}`}>
                    {log.action.charAt(0).toUpperCase() + log.action.slice(1)}
                  </span>
                </div>
                
                <div className="text-white/70">{formatEntityType(log.entity_type)}</div>
                
                <div className="text-white/70 font-mono text-sm truncate" title={log.entity_id}>
                  {log.entity_id}
                </div>
                
                <div className="flex justify-start">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getRoleBadgeColor(log.changed_by.role)}`}>
                    {log.changed_by.role.charAt(0).toUpperCase() + log.changed_by.role.slice(1)}
                  </span>
                </div>
                
                <div className="text-white/70 text-sm">{formatDate(log.created_at)}</div>
                
                <div className="flex justify-center">
                  <button 
                    className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-all"
                    title="View Details"
                    onClick={() => console.log('View details for log:', log._id)}
                  >
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-white/60">
                {searchQuery || filterAction !== 'all' || filterEntity !== 'all' 
                  ? 'No activity logs found matching your filters' 
                  : 'No activity logs found'}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ActivityLogs;
