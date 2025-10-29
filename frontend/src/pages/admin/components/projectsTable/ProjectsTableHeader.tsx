import React from 'react';

const ProjectsTableHeader: React.FC = () => {
  return (
    <thead className="text-left text-white/70">
      <tr>
        <th className="px-4 py-3 font-medium">Name</th>
        <th className="px-4 py-3 font-medium">Customer</th>
        <th className="px-4 py-3 font-medium">Manager</th>
        <th className="px-4 py-3 font-medium">Status</th>
        <th className="px-4 py-3 font-medium">Priority</th>
        <th className="px-4 py-3 font-medium">Created</th>
      </tr>
    </thead>
  );
};

export default ProjectsTableHeader;
