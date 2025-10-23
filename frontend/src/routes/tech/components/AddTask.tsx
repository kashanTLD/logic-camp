import React from "react";
import AddTask from "../../../common/AddTask";
import TechLayout from "../TechLayout";

const TechAddTask: React.FC = () => {
  return (
    <AddTask 
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
    />
  );
};

export default TechAddTask;
