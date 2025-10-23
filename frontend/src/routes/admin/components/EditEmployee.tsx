import React from "react";
import EditEmployee from "../../../common/EditEmployee";
import AdminLayout from "../AdminLayout";

const AdminEditEmployee: React.FC = () => {
  return (
    <EditEmployee 
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin User"
    />
  );
};

export default AdminEditEmployee;
