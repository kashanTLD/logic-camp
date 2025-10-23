import React from 'react';
import TechLayout from '../TechLayout';
import CommonAddEmployee from '../../../common/AddEmployee';

const TechAddEmployee: React.FC = () => {
  return (
    <CommonAddEmployee
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
      userRole="tech"
    />
  );
};

export default TechAddEmployee;
