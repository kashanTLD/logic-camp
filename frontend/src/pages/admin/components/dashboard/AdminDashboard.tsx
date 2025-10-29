import Stats from "./Stats"
import { ProjectsTable } from "../projectsTable";

const AdminDashboard = () => {
  return (
    <div>
        <Stats/>
        <ProjectsTable />
    </div>
  )
}

export default AdminDashboard