import React from "react";
import ProjectEdit from "../../../common/ProjectEdit";
import AdminLayout from "../AdminLayout";

const AdminProjectEdit: React.FC = () => {
  return (
    <ProjectEdit 
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin User"
    />
  );
};

export default AdminProjectEdit;
