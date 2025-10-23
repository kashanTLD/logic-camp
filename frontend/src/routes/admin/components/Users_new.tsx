import React from "react";
import AdminLayout from "../AdminLayout";
import CommonUsers from "../../../common/Users";

const AdminUsers: React.FC = () => {
  return (
    <CommonUsers
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin"
      userRole="admin"
    />
  );
};

export default AdminUsers;
