import React from "react";
import CreateProject from "../../../common/CreateProject";
import SupportLayout from "../SupportLayout";

const SupportCreateProject: React.FC = () => {
  return (
    <CreateProject
      Layout={SupportLayout}
      basePath="/support"
      userName="Support Manager"
      userRole="support"
    />
  );
};

export default SupportCreateProject;
