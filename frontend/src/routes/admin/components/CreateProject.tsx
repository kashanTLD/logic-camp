import React from 'react';
import AdminLayout from '../AdminLayout';
import CommonCreateProject from '../../../common/CreateProject';

const AdminCreateProject: React.FC = () => {
  return (
    <CommonCreateProject
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin"
      userRole="admin"
    />
  );
};

export default AdminCreateProject;
