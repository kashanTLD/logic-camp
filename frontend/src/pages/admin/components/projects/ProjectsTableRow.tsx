import React from 'react';
import { Link } from 'react-router-dom';

interface ProjectRowProps {
  project: any;
}

const formatDate = (iso: string | Date | undefined) => {
  if (!iso) return '-';
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const ProjectsTableRow: React.FC<ProjectRowProps> = ({ project }) => {
  const customerName = project?.customer_id?.name || project?.customer_id?.company_name || '-';
  const managerName = project?.manager_id?.name || '-';

  return (
    <tr className="hover:bg-white/5 transition-colors">
      <td className="px-4 py-3 text-white">
        <Link to={`/admin/projects/${project._id}`} className="text-aqua hover:underline">
          {project.name}
        </Link>
      </td>
      <td className="px-4 py-3 text-white/80">{customerName}</td>
      <td className="px-4 py-3 text-white/80">{managerName}</td>
      <td className="px-4 py-3">
        <span className="text-white/80 capitalize">{project.status}</span>
      </td>
      <td className="px-4 py-3">
        <span className="text-white/80 capitalize">{project.priority}</span>
      </td>
      <td className="px-4 py-3 text-white/60">{formatDate(project.created_at)}</td>
    </tr>
  );
};

export default ProjectsTableRow;
