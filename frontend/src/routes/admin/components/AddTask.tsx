import React from "react";
import AddTask from "../../../common/AddTask";
import AdminLayout from "../AdminLayout";

const AdminAddTask: React.FC = () => {
  return (
    <AddTask 
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin User"
    />
  );
};

export default AdminAddTask;
