import React from "react";
import TechLayout from "../TechLayout";
import CommonProjects from "../../../common/Projects";

const TechProjects: React.FC = () => {
  return (
    <CommonProjects
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
      userRole="tech"
    />
  );
};

export default TechProjects;
