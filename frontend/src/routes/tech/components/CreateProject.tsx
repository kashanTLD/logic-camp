import React from 'react';
import TechLayout from '../TechLayout';
import CommonCreateProject from '../../../common/CreateProject';

const TechCreateProject: React.FC = () => {
  return (
    <CommonCreateProject
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
      userRole="tech"
    />
  );
};

export default TechCreateProject;
