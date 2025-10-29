import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../../../shared/api';
import ProjectsToolbar from './ProjectsToolbar';
import ProjectsTableHeader from './ProjectsTableHeader';
import ProjectsTableRow from './ProjectsTableRow';
import ProjectsPagination from './ProjectsPagination';

interface ProjectItem {
  _id: string;
  name: string;
  status: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  created_at: string;
  customer_id?: { name?: string; company_name?: string } | null;
  manager_id?: { _id?: string; name?: string } | null;
  support_id?: { _id?: string; name?: string } | null;
}

interface UserOption { value: string; label: string }

const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('');
  const [managerId, setManagerId] = useState('');
  const [salesId, setSalesId] = useState('');
  const [status, setStatus] = useState('');
  const [customerId, setCustomerId] = useState('');

  const [managers, setManagers] = useState<UserOption[]>([]);
  const [sales, setSales] = useState<UserOption[]>([]);
  const [customers, setCustomers] = useState<UserOption[]>([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res: any = await api.get('/users?page=1&limit=100');
        const list: any[] = res?.data?.users ?? res?.users ?? [];
        const mgr = list.filter((u: any) => u?.role === 'manager').map((u: any) => ({ value: u._id, label: u.name || u.email }));
        const sls = list.filter((u: any) => u?.role === 'sales').map((u: any) => ({ value: u._id, label: u.name || u.email }));
        setManagers(mgr);
        setSales(sls);
      } catch (e) {
        // ignore silently for now
      }
    };
    loadUsers();
  }, []);

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const res: any = await api.get('/admin/customers?page=1&limit=200');
        const payload = res?.data ?? res;
        const list: any[] = payload?.customers || payload?.data?.customers || [];
        setCustomers(list.map((c: any) => ({ value: c._id, label: c.name || c.company_name || c.email })));
      } catch {}
    };
    loadCustomers();
  }, []);

  const query = useMemo(() => {
    const params: Record<string, string> = { page: String(page), limit: '20' };
    if (search) params.search = search;
    if (priority) params.priority = priority;
    if (managerId) params.manager_id = managerId;
    if (salesId) params.sales_id = salesId;
    if (status) params.status = status;
    if (customerId) params.customer_id = customerId;
    const qs = new URLSearchParams(params).toString();
    return `/admin/projects?${qs}`;
  }, [page, search, priority, managerId, salesId, status, customerId]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res: any = await api.get(query);
        const payload = res?.data ?? res;
        const data = payload?.data ?? payload;
        setProjects(data?.projects || []);
        setPages(data?.pagination?.pages || 1);
      } catch (e: any) {
        setError(e?.message || 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query]);

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-4">
          <h1 className="text-white text-xl font-semibold">Projects</h1>
          <Link
            to="/admin/projects/add-project"
            className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            Add Project
          </Link>
        </div>
        <ProjectsToolbar
          search={search}
          onSearchChange={(v) => { setPage(1); setSearch(v); }}
          priority={priority}
          onPriorityChange={(v) => { setPage(1); setPriority(v); }}
          managerId={managerId}
          onManagerChange={(v) => { setPage(1); setManagerId(v); }}
          salesId={salesId}
          onSalesChange={(v: string) => { setPage(1); setSalesId(v); }}
          status={status}
          onStatusChange={(v: string) => { setPage(1); setStatus(v); }}
          customerId={customerId}
          onCustomerChange={(v: string) => { setPage(1); setCustomerId(v); }}
          managers={managers}
          sales={sales}
          customers={customers}
        />

        {error && <div className="px-4 py-3 text-red-400">{error}</div>}

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <ProjectsTableHeader />
            <tbody className="divide-y divide-grey/50">
              {!loading && projects.length === 0 && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={6}>No projects found.</td></tr>
              )}
              {projects.map((p) => (
                <ProjectsTableRow key={p._id} project={p} />
              ))}
            </tbody>
          </table>
        </div>

        <ProjectsPagination
          page={page}
          pages={pages}
          onPrev={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => Math.min(pages, p + 1))}
        />
      </div>
    </div>
  );
};

export default ProjectsPage;
