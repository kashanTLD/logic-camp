import React from "react";
import EditGoal from "../../../common/EditGoal";
import AdminLayout from "../AdminLayout";

const AdminEditGoal: React.FC = () => {
  return (
    <EditGoal 
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin User"
    />
  );
};

export default AdminEditGoal;
