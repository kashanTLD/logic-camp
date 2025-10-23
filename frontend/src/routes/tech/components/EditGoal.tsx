import React from "react";
import EditGoal from "../../../common/EditGoal";
import TechLayout from "../TechLayout";

const TechEditGoal: React.FC = () => {
  return (
    <EditGoal 
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
    />
  );
};

export default TechEditGoal;
