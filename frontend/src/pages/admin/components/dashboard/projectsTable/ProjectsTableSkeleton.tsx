import React from 'react';

const Row = () => (
  <tr>
    <td className="px-4 py-3"><div className="h-4 w-40 bg-white/10 rounded animate-pulse" /></td>
    <td className="px-4 py-3"><div className="h-4 w-32 bg-white/10 rounded animate-pulse" /></td>
    <td className="px-4 py-3"><div className="h-4 w-28 bg-white/10 rounded animate-pulse" /></td>
    <td className="px-4 py-3"><div className="h-4 w-20 bg-white/10 rounded animate-pulse" /></td>
    <td className="px-4 py-3"><div className="h-4 w-20 bg-white/10 rounded animate-pulse" /></td>
    <td className="px-4 py-3"><div className="h-4 w-24 bg-white/10 rounded animate-pulse" /></td>
  </tr>
);

const ProjectsTableSkeleton: React.FC = () => {
  return (
    <tbody className="text-white/70">
      <Row />
      <Row />
      <Row />
    </tbody>
  );
};

export default ProjectsTableSkeleton;
