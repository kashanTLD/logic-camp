import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../../../../shared/api';
import ProjectsTableHeader from './ProjectsTableHeader';
import ProjectsTableRow from './ProjectsTableRow';
import ProjectsTableSkeleton from './ProjectsTableSkeleton';
import ProjectsTableEmpty from './ProjectsTableEmpty';

interface ProjectItem {
  _id: string;
  name: string;
  status: string;
  priority: string;
  created_at: string;
  customer_id?: { name?: string; company_name?: string } | null;
  manager_id?: { name?: string } | null;
}

const ProjectsTable: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res: any = await api.get('/admin/projects?limit=10&page=1');
        const payload = res?.data ?? res;
        const list: ProjectItem[] = payload?.projects || [];
        setProjects(list);
      } catch (e: any) {
        setError(e?.message || 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="mt-8 bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-white text-lg font-semibold">Latest Projects</h3>
          <p className="text-white/50 text-sm">Recently created projects</p>
        </div>
        <Link
          to="/admin/projects"
          className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors"
        >
          View all
        </Link>
      </div>

      {error && <div className="px-4 py-3 text-red-400">{error}</div>}

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <ProjectsTableHeader />
          {loading ? (
            <ProjectsTableSkeleton />
          ) : !projects || projects.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={6}>
                  <ProjectsTableEmpty />
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody className="divide-y divide-grey/50">
              {projects.map((p) => (
                <ProjectsTableRow key={p._id} project={p} />
              ))}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
};

export default ProjectsTable;
