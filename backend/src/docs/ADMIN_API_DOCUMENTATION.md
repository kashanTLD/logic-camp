# Admin API Documentation

## Overview
Complete admin API implementation for Logic Camp CRM/Project Management system. All endpoints require admin authentication via JWT token with admin role.

## Base URL
All admin endpoints are prefixed with `/api/admin`

## Authentication
```
Authorization: Bearer <jwt_token>
```
User must have `role: 'admin'` to access these endpoints.

## API Endpoints

### 1. Authentication (`/admin/auth`)
- `POST /login` - Admin login
- `POST /register` - Create new admin user (requires existing admin auth)

### 2. User Management (`/admin/users`)
- `GET /` - List all users (paginated)
- `GET /:id` - Get user by ID
- `POST /` - Create new user
- `PUT /:id` - Update user
- `DELETE /:id` - Deactivate user
- `PUT /:id/activate` - Activate user

### 3. Project Management (`/admin/projects`)
- `GET /` - List projects (paginated, filterable)
  - Query params: `page`, `limit`, `search`, `status`, `priority`, `manager_id`
- `GET /stats` - Project statistics and analytics
- `GET /:id` - Get project details with tasks and progress
- `GET /:id/team` - Get project team members
- `POST /` - Create new project
- `PUT /:id` - Update project
- `DELETE /:id` - Delete project

### 4. Customer Management (`/admin/customers`)
- `GET /` - List customers (paginated, filterable)
  - Query params: `page`, `limit`, `search`, `status`
- `GET /search` - Search customers by name/company/email
  - Query params: `q` (search query)
- `GET /stats` - Customer statistics and analytics
- `GET /:id` - Get customer details with projects and leads
- `POST /` - Create new customer
- `PUT /:id` - Update customer
- `DELETE /:id` - Delete customer (if no active projects)

### 5. Lead Management (`/admin/leads`)
- `GET /` - List leads (paginated, filterable)
  - Query params: `page`, `limit`, `search`, `status`, `priority`, `source`, `agent_id`
- `GET /stats` - Lead statistics and conversion analytics
- `GET /high-priority` - Get high priority leads
- `GET /:id` - Get lead details
- `POST /` - Create new lead
- `PUT /:id` - Update lead
- `PUT /:id/convert` - Convert lead to customer
- `PUT /:id/assign` - Assign lead to agent
- `DELETE /:id` - Delete lead

### 6. Task Management (`/admin/tasks`)
- `GET /` - List tasks (paginated, filterable)
  - Query params: `page`, `limit`, `search`, `status`, `project_id`, `goal_id`, `tech_employee_id`
- `GET /stats` - Task statistics and employee workload
- `GET /overdue` - Get overdue tasks
- `GET /:id` - Get task details
- `POST /` - Create new task
- `PUT /:id` - Update task
- `PUT /:id/assign` - Assign task to employee
- `PUT /:id/complete` - Mark task as completed
- `PUT /:id/time` - Add time entry to task
- `DELETE /:id` - Delete task

### 7. Goal Management (`/admin/goals`)
- `GET /` - List goals (paginated, filterable)
  - Query params: `page`, `limit`, `search`, `status`, `project_id`, `support_employee_id`
- `GET /stats` - Goal statistics and progress analytics
- `GET /:id` - Get goal details with tasks and progress
- `GET /:id/progress` - Get goal progress details
- `POST /` - Create new goal
- `PUT /:id` - Update goal
- `PUT /:id/assign` - Assign goal to support employee
- `DELETE /:id` - Delete goal (if no associated tasks)

### 8. Dashboard Analytics (`/admin/dashboard`)
- `GET /overview` - System overview with key metrics
- `GET /revenue` - Revenue analytics (MRR, project values, trends)
- `GET /performance` - Performance metrics (tasks, leads, projects)
- `GET /activity` - Activity analytics
  - Query params: `days` (default: 30)
- `GET /health` - System health alerts and issues
- `GET /team` - Team performance analytics

### 9. Activity Logs (`/admin/activity`)
- `GET /` - List activity logs (paginated, filterable)
  - Query params: `page`, `limit`, `entity_type`, `entity_id`, `action`, `user_id`, `start_date`, `end_date`
- `GET /recent` - Get recent activity
  - Query params: `limit` (default: 50)
- `GET /summary` - Activity summary analytics
  - Query params: `days`, `end_date`
- `GET /:id` - Get activity log details
- `GET /entity/:entityType/:entityId` - Get activity logs for specific entity
- `GET /user/:userId` - Get activity logs for specific user
- `GET /user/:userId/stats` - Get user activity statistics
- `DELETE /:id` - Delete activity log
- `DELETE /bulk/cleanup` - Bulk delete old activity logs

## Response Format
All endpoints return JSON in the following format:

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully", // Optional
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "pages": 5
    }
  }
}
```

## Key Features

### 1. Complete CRUD Operations
- Full Create, Read, Update, Delete operations for all major entities
- Proper validation and error handling
- Relationship management between entities

### 2. Advanced Analytics
- Revenue tracking (MRR, project values)
- Performance metrics (completion rates, conversion rates)
- Team productivity analytics
- System health monitoring

### 3. Audit Trail
- Complete activity logging for all admin actions
- Entity change tracking with old/new data
- User activity monitoring
- Bulk cleanup operations

### 4. Search & Filtering
- Text search across relevant fields
- Status-based filtering
- Date range filtering
- Employee/agent assignment filtering

### 5. Business Logic
- Lead to customer conversion
- Task assignment and completion tracking
- Project team management
- Goal progress tracking

### 6. Data Integrity
- Validation before deletion (e.g., can't delete customer with active projects)
- Proper relationship handling
- Status consistency checks

## Security Features
- Role-based access control (admin only)
- JWT token authentication
- Activity logging for audit compliance
- Sensitive data sanitization in logs

## Performance Optimizations
- Pagination for large datasets
- Selective field population
- Efficient database queries with proper indexing
- Aggregation pipelines for analytics

## Error Handling
- Comprehensive error messages
- Proper HTTP status codes
- Validation error details
- Database constraint handling

This admin API provides complete administrative control over the Logic Camp system with robust analytics, audit trails, and data management capabilities.
