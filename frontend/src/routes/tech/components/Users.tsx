import React from "react";
import TechLayout from "../TechLayout";
import CommonUsers from "../../../common/Users";

const TechUsers: React.FC = () => {
  return (
    <CommonUsers
      Layout={TechLayout}
      basePath="/tech"
      userName="Tech Manager"
      userRole="tech"
    />
  );
};

export default TechUsers;
