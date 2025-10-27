import React from "react";
import TechLayout from "../TechLayout";
import CommonProjectDetail from "../../../common/ProjectDetail";

const TechProjectDetail: React.FC = () => {
  return (
    <CommonProjectDetail
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
      userRole="tech"
    />
  );
};

export default TechProjectDetail;
