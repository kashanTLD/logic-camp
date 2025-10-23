import React from "react";
import ProjectEdit from "../../../common/ProjectEdit";
import TechLayout from "../TechLayout";

const TechProjectEdit: React.FC = () => {
  return (
    <ProjectEdit 
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
    />
  );
};

export default TechProjectEdit;
