import React from "react";
import AdminLayout from "../AdminLayout";
import CommonProjects from "../../../common/Projects";

const AdminProjects: React.FC = () => {
  return (
    <CommonProjects
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin"
      userRole="admin"
    />
  );
};

export default AdminProjects;
