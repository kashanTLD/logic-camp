import React from "react";
import EditEmployee from "../../../common/EditEmployee";
import TechLayout from "../TechLayout";

const TechEditEmployee: React.FC = () => {
  return (
    <EditEmployee 
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech User"
    />
  );
};

export default TechEditEmployee;
