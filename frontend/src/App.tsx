import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import ProtectedRoute from "./routes/admin/components/ProtectedRoute"
import Login from "./routes/admin/auth/Login"
import AdminDash from "./routes/admin/components/AdminDash"
import AdminProjects from "./routes/admin/components/Projects"
import AdminCreateProject from "./routes/admin/components/CreateProject"
import AdminProjectDetail from "./routes/admin/components/AdminProjectDetail"
import ProjectEdit from "./routes/admin/components/ProjectEdit"
import ProjectRecurring from "./routes/admin/components/ProjectRecurring"
import ProjectUpsell from "./routes/admin/components/ProjectUpsell"
import AdminChat from "./routes/admin/components/AdminChat"
import AdminUsers from "./routes/admin/components/AdminUsers"
import AdminAddEmployee from "./routes/admin/components/AdminAddEmployee"
import EditEmployee from "./routes/admin/components/EditEmployee"
import EditGoal from "./routes/admin/components/EditGoal"
import EditTask from "./routes/admin/components/EditTask"
import AdminAddTask from "./routes/admin/components/AddTask"
import Customers from "./routes/admin/components/Customers"
import ActivityLogs from "./routes/admin/components/ActivityLogs"
import Analytics from "./routes/admin/components/Analytics"
import BusinessDirectory from "./routes/admin/components/BusinessDirectory"
import TechLogin from "./routes/tech/auth/login"
import TechDash from "./routes/tech/components/TechDash"
import TechProjects from "./routes/tech/components/Projects"
import TechCreateProject from "./routes/tech/components/CreateProject"
import TechProjectDetail from "./routes/tech/components/TechProjectDetail"
import TechUsers from "./routes/tech/components/Users"
import TechAddEmployee from "./routes/tech/components/AddEmployee"
import TechEditEmployee from "./routes/tech/components/EditEmployee"
import TechProjectEdit from "./routes/tech/components/ProjectEdit"
import TechEditGoal from "./routes/tech/components/EditGoal"
import TechAddTask from "./routes/tech/components/AddTask"
import TechChat from "./routes/tech/components/TechChat"
import SupportLogin from "./routes/support/auth/login"
import SupportDash from "./routes/support/components/SupportDash"
import SupportProjects from "./routes/support/components/SupportProjects"
import SupportCreateProject from "./routes/support/components/SupportCreateProject"
import SupportProjectEdit from "./routes/support/components/SupportProjectEdit"
import SupportProjectDetail from "./routes/support/components/SupportProjectDetail"
import SupportGoals from "./routes/support/components/SupportGoals"
import SupportChat from "./routes/support/components/SupportChat"
import SupportUpsell from "./routes/support/components/SupportUpsell"
import SupportRecurring from "./routes/support/components/SupportRecurring"
import SalesLogin from "./routes/sales/auth/Login"
import SalesDash from "./routes/sales/components/SalesDash"
import AddCustomer from "./routes/sales/components/AddCustomer"
import SalesChat from "./routes/sales/components/SalesChat"
import SalesDirectory from "./routes/sales/components/SalesDirectory"
import SalesAddBusiness from "./routes/sales/components/SalesAddBusiness"
import SalesStats from "./routes/sales/components/SalesStats"
import SalesMySales from "./routes/sales/components/SalesMySales"
import TechEmployeeLogin from "./routes/TechEmployee/auth/login"
import TechEmployeeDash from "./routes/TechEmployee/components/TechEmployeeDash"
import TechEmployeeChat from "./routes/TechEmployee/components/TechEmployeeChat"
import TechEmployeeProjects from "./routes/TechEmployee/components/TechEmployeeProjects"
import TechEmployeeProjectDetail from "./routes/TechEmployee/components/TechEmployeeProjectDetail"
import TechEmployeeGoalDetail from "./routes/TechEmployee/components/TechEmployeeGoalDetail"
import TechEmployeeTaskDetail from "./routes/TechEmployee/components/TechEmployeeTaskDetail"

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
              <AdminProjects/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/create" element={
            <ProtectedRoute requiredRole="admin">
              <AdminCreateProject/>
            </ProtectedRoute>
          } />
          <Route path="/admin/projects/detail/:id" element={
            <ProtectedRoute requiredRole="admin">
              <AdminProjectDetail/>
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
          <Route path="/admin/projects/:projectId/goals/:goalId/tasks/add" element={
            <ProtectedRoute requiredRole="admin">
              <AdminAddTask/>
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
              <AdminUsers/>
            </ProtectedRoute>
          } />
          <Route path="/admin/users/add" element={
            <ProtectedRoute requiredRole="admin">
              <AdminAddEmployee/>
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
          <Route path="/tech/login" element={<TechLogin/>} />
          <Route path="/tech/dashboard" element={
            <ProtectedRoute requiredRole="tech">
              <TechDash/>
            </ProtectedRoute>
          } />
          <Route path="/tech/projects" element={
            <ProtectedRoute requiredRole="tech">
              <TechProjects/>
            </ProtectedRoute>
          } />
          <Route path="/tech/projects/create" element={
            <ProtectedRoute requiredRole="tech">
              <TechCreateProject/>
            </ProtectedRoute>
          } />
          <Route path="/tech/projects/detail/:id" element={
            <ProtectedRoute requiredRole="tech">
              <TechProjectDetail/>
            </ProtectedRoute>
          } />
          <Route path="/tech/projects/edit/:id" element={
            <ProtectedRoute requiredRole="tech">
              <TechProjectEdit/>
            </ProtectedRoute>
          } />
          <Route path="/tech/projects/:projectId/goals/:goalId/edit" element={
            <ProtectedRoute requiredRole="tech">
              <TechEditGoal/>
            </ProtectedRoute>
          } />
          <Route path="/tech/projects/:projectId/goals/:goalId/tasks/add" element={
            <ProtectedRoute requiredRole="tech">
              <TechAddTask/>
            </ProtectedRoute>
          } />
          <Route path="/tech/users" element={
            <ProtectedRoute requiredRole="tech">
              <TechUsers/>
            </ProtectedRoute>
          } />
          <Route path="/tech/users/add" element={
            <ProtectedRoute requiredRole="tech">
              <TechAddEmployee/>
            </ProtectedRoute>
          } />
          <Route path="/tech/users/edit/:id" element={
            <ProtectedRoute requiredRole="tech">
              <TechEditEmployee/>
            </ProtectedRoute>
          } />
          <Route path="/tech/chat" element={
            <ProtectedRoute requiredRole="tech">
              <TechChat/>
            </ProtectedRoute>
          } />
          <Route path="/support/login" element={<SupportLogin/>} />
          <Route path="/support/dashboard" element={
            <ProtectedRoute requiredRole="support">
              <SupportDash/>
            </ProtectedRoute>
          } />
          <Route path="/support/projects" element={
            <ProtectedRoute requiredRole="support">
              <SupportProjects/>
            </ProtectedRoute>
          } />
          <Route path="/support/projects/create" element={
            <ProtectedRoute requiredRole="support">
              <SupportCreateProject/>
            </ProtectedRoute>
          } />
          <Route path="/support/projects/edit/:id" element={
            <ProtectedRoute requiredRole="support">
              <SupportProjectEdit/>
            </ProtectedRoute>
          } />
          <Route path="/support/projects/:id" element={
            <ProtectedRoute requiredRole="support">
              <SupportProjectDetail/>
            </ProtectedRoute>
          } />
          <Route path="/support/goals" element={
            <ProtectedRoute requiredRole="support">
              <SupportGoals/>
            </ProtectedRoute>
          } />
          <Route path="/support/chat" element={
            <ProtectedRoute requiredRole="support">
              <SupportChat/>
            </ProtectedRoute>
          } />
          <Route path="/support/upsell" element={
            <ProtectedRoute requiredRole="support">
              <SupportUpsell/>
            </ProtectedRoute>
          } />
          <Route path="/support/recurring" element={
            <ProtectedRoute requiredRole="support">
              <SupportRecurring/>
            </ProtectedRoute>
          } />
          <Route path="/sales/login" element={<SalesLogin/>} />
          <Route path="/sales/dashboard" element={
            <ProtectedRoute requiredRole="sales">
              <SalesDash/>
            </ProtectedRoute>
          } />
          <Route path="/sales/customers/add" element={
            <ProtectedRoute requiredRole="sales">
              <AddCustomer/>
            </ProtectedRoute>
          } />
          <Route path="/sales/chat" element={
            <ProtectedRoute requiredRole="sales">
              <SalesChat/>
            </ProtectedRoute>
          } />
          <Route path="/sales/directory" element={
            <ProtectedRoute requiredRole="sales">
              <SalesDirectory/>
            </ProtectedRoute>
          } />
          <Route path="/sales/leads/add" element={
            <ProtectedRoute requiredRole="sales">
              <SalesAddBusiness/>
            </ProtectedRoute>
          } />
          <Route path="/sales/stats" element={
            <ProtectedRoute requiredRole="sales">
              <SalesStats/>
            </ProtectedRoute>
          } />
          <Route path="/sales/my-sales" element={
            <ProtectedRoute requiredRole="sales">
              <SalesMySales/>
            </ProtectedRoute>
          } />
          <Route path="/tech-employee/login" element={<TechEmployeeLogin/>} />
          <Route path="/tech-employee/dashboard" element={
            <ProtectedRoute requiredRole="tech">
              <TechEmployeeDash/>
            </ProtectedRoute>
          } />
          <Route path="/tech-employee/chat" element={
            <ProtectedRoute requiredRole="tech">
              <TechEmployeeChat/>
            </ProtectedRoute>
          } />
          <Route path="/tech-employee/projects" element={
            <ProtectedRoute requiredRole="tech">
              <TechEmployeeProjects/>
            </ProtectedRoute>
          } />
          <Route path="/tech-employee/projects/:projectId" element={
            <ProtectedRoute requiredRole="tech">
              <TechEmployeeProjectDetail/>
            </ProtectedRoute>
          } />
          <Route path="/tech-employee/projects/:projectId/goals/:goalId" element={
            <ProtectedRoute requiredRole="tech">
              <TechEmployeeGoalDetail/>
            </ProtectedRoute>
          } />
          <Route path="/tech-employee/projects/:projectId/goals/:goalId/tasks/:taskId" element={
            <ProtectedRoute requiredRole="tech">
              <TechEmployeeTaskDetail/>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App