import React from 'react';
import AdminLayout from '../AdminLayout';
import CommonAddEmployee from '../../../common/AddEmployee';

const AdminAddEmployee: React.FC = () => {
  return (
    <CommonAddEmployee
      Layout={AdminLayout}
      basePath="/admin"
      userName="Admin"
      userRole="admin"
    />
  );
};

export default AdminAddEmployee;
