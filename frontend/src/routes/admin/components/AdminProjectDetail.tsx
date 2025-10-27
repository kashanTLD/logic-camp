import React from "react";
import AdminLayout from "../AdminLayout";
import CommonProjectDetail from "../../../common/ProjectDetail";

const AdminProjectDetail: React.FC = () => {
  return (
    <CommonProjectDetail
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin"
      userRole="admin"
    />
  );
};

export default AdminProjectDetail;
