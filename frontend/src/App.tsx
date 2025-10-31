import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AdminLogin from './pages/admin/auth/AdminLogin';
import { Toaster } from 'sonner';

// Layouts
import AdminLayout from './layouts/AdminLayout';
// import ManagerLayout from './layouts/manager/ManagerLayout';
// import SalesLayout from './layouts/sales/SalesLayout';
// import SupportLayout from './layouts/support/SupportLayout';
// etc.

// Pages
import AdminDashboard from './pages/admin/Admin';
import ProjectsPage from './pages/admin/components/projects/ProjectsPage';
import AddProjectPage from './pages/admin/components/projects/AddProjectPage';
import ProjectDetailPage from './pages/admin/components/projects/ProjectDetailPage';
import TaskDetailPage from './pages/admin/components/projects/TaskDetailPage';
import ServicesPage from './pages/admin/components/services/ServicesPage';
import CustomersPage from './pages/admin/components/customers/CustomersPage';
import EmployeesPage from './pages/admin/components/employees/EmployeesPage';
import BusinessDirectoriesPage from './pages/admin/components/businessDirectories/BusinessDirectoriesPage';
import SalesPage from './pages/admin/components/sales/SalesPage';
import UpsellsPage from './pages/admin/components/upsells/UpsellsPage';
import RecurringsPage from './pages/admin/components/recurrings/RecurringsPage';
import ActivityLogsPage from './pages/admin/components/activity/ActivityLogsPage';
import Home from './Home';
// import ManagerDashboard from './pages/manager/Dashboard';
// import SalesDashboard from './pages/sales/Dashboard';
// import SupportDashboard from './pages/support/Dashboard';
// import TechDashboard from './pages/tech/Dashboard';
// etc.

// Helper: Return the dashboard path based on role
const getDashboardPath = (role: string) => {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'manager':
      return '/manager/dashboard';
    case 'sales':
      return '/sales/dashboard';
    case 'closer':
      return '/closer/dashboard';
    case 'support':
      return '/support/dashboard';
    case 'tech':
      return '/tech/dashboard';
    default:
      return '/';
  }
};

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: string[] }> = ({
  children,
  allowedRoles,
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const dashboard = getDashboardPath(user.role);
    return <Navigate to={dashboard} replace />;
  }

  return <>{children}</>;
};

// Public Route Component
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (user) {
    const dashboard = getDashboardPath(user.role);
    return <Navigate to={dashboard} replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Route */}
          <Route
            path="/admin/login"
            element={
              <PublicRoute>
                <AdminLogin />
              </PublicRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            {/* Add more admin pages here */}
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/add-project" element={<AddProjectPage />} />
            <Route path="projects/:id" element={<ProjectDetailPage />} />
            <Route path="projects/:projectId/tasks/:taskId" element={<TaskDetailPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="employees" element={<EmployeesPage />} />
            <Route path="business-directories" element={<BusinessDirectoriesPage />} />
            <Route path="sales" element={<SalesPage />} />
            <Route path="upsells" element={<UpsellsPage />} />
            <Route path="recurrings" element={<RecurringsPage />} />
            <Route path="activity-logs" element={<ActivityLogsPage />} />
          </Route>

          {/* Default redirect */}
          <Route path="/" element={<Home/>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;


// <Route // path="/sales/dashboard" // element={ // <ProtectedRoute allowedRoles={['sales']}> // <SalesDashboard /> // </ProtectedRoute> // } // /> // <Route // path="/closer/dashboard" // element={ // <ProtectedRoute allowedRoles={['closer']}> // <CloserDashboard /> // </ProtectedRoute> // } // /> // <Route // path="/support/dashboard" // element={ // <ProtectedRoute allowedRoles={['support']}> // <SupportDashboard /> // </ProtectedRoute> // } // /> // <Route // path="/tech/dashboard" // element={ // <ProtectedRoute allowedRoles={['tech']}> // <TechDashboard /> // </ProtectedRoute> // } // /> // <Route // path="/manager/dashboard" // element={ // <ProtectedRoute allowedRoles={['manager']}> // <ManagerDashboard /> // </ProtectedRoute> // } // />