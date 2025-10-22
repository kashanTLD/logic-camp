import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import ProtectedRoute from "./routes/admin/components/ProtectedRoute"
import Login from "./routes/admin/auth/Login"
import AdminDash from "./routes/admin/components/AdminDash"
import Projects from "./routes/admin/components/Projects"
import CreateProject from "./routes/admin/components/CreateProject"
import ProjectEdit from "./routes/admin/components/ProjectEdit"
import ProjectRecurring from "./routes/admin/components/ProjectRecurring"
import ProjectUpsell from "./routes/admin/components/ProjectUpsell"
import AdminChat from "./routes/admin/components/AdminChat"
import Users from "./routes/admin/components/Users"
import AddEmployee from "./routes/admin/components/AddEmployee"
import EditEmployee from "./routes/admin/components/EditEmployee"
import EditGoal from "./routes/admin/components/EditGoal"
import EditTask from "./routes/admin/components/EditTask"
import Customers from "./routes/admin/components/Customers"
import ActivityLogs from "./routes/admin/components/ActivityLogs"
import Analytics from "./routes/admin/components/Analytics"
import BusinessDirectory from "./routes/admin/components/BusinessDirectory"

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/admin/login" element={<Login/>} />
          <Route path="/" element={
            <ProtectedRoute requiredRole="admin">
              <AdminDash/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects" element={
            <ProtectedRoute requiredRole="admin">
              <Projects/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/create" element={
            <ProtectedRoute requiredRole="admin">
              <CreateProject/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/edit/:id" element={
            <ProtectedRoute requiredRole="admin">
              <ProjectEdit/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/:projectId/goals/:goalId/edit" element={
            <ProtectedRoute requiredRole="admin">
              <EditGoal/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/:projectId/goals/:goalId/tasks/:taskId/edit" element={
            <ProtectedRoute requiredRole="admin">
              <EditTask/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/:id/recurring" element={
            <ProtectedRoute requiredRole="admin">
              <ProjectRecurring/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/:id/upsells" element={
            <ProtectedRoute requiredRole="admin">
              <ProjectUpsell/>
            </ProtectedRoute>
          } />
          <Route path="/admin/chat" element={
            <ProtectedRoute requiredRole="admin">
              <AdminChat/>
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute requiredRole="admin">
              <Users/>
            </ProtectedRoute>
          } />
          <Route path="/admin/users/add" element={
            <ProtectedRoute requiredRole="admin">
              <AddEmployee/>
            </ProtectedRoute>
          } />
          <Route path="/admin/users/edit/:id" element={
            <ProtectedRoute requiredRole="admin">
              <EditEmployee/>
            </ProtectedRoute>
          } />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRole="admin">
              <AdminDash/>
            </ProtectedRoute>
          } />
          <Route path="/admin/customers" element={
            <ProtectedRoute requiredRole="admin">
              <Customers/>
            </ProtectedRoute>
          } />
          <Route path="/admin/logs" element={
            <ProtectedRoute requiredRole="admin">
              <ActivityLogs/>
            </ProtectedRoute>
          } />
          <Route path="/admin/analytics" element={
            <ProtectedRoute requiredRole="admin">
              <Analytics/>
            </ProtectedRoute>
          } />
          <Route path="/admin/directory" element={
            <ProtectedRoute requiredRole="admin">
              <BusinessDirectory/>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App