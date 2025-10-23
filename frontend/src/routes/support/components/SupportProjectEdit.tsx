import React from "react";
import ProjectEdit from "../../../common/ProjectEdit";
import SupportLayout from "../SupportLayout";

const SupportProjectEdit: React.FC = () => {
  return (
    <ProjectEdit
      Layout={SupportLayout}
      basePath="/support"
      userName="Support Manager"
    />
  );
};

export default SupportProjectEdit;
