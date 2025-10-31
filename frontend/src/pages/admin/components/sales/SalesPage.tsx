import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../../shared/api';

interface ProjectItem {
  _id: string;
  name: string;
  status: 'planning' | 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  sale_price?: number;
  created_at: string;
  customer_id?: { name?: string; company_name?: string } | null;
  support_id?: { _id?: string; name?: string } | null;
  sales_id?: { _id?: string; name?: string } | null;
}

interface Option { value: string; label: string }

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full ${props.className || ''}`} />
);

const Select: React.FC<{ value: string; onChange: (v: string) => void; options: Option[] }> = ({ value, onChange, options }) => (
  <select className="bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-2 py-2 w-full" value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map(o => (<option key={o.value || o.label} value={o.value}>{o.label}</option>))}
  </select>
);

const statusOptions: Option[] = [
  { value: '', label: 'All status' },
  { value: 'planning', label: 'Planning' },
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'Review' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const SalesPage: React.FC = () => {
  const navigate = useNavigate();

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [salesId, setSalesId] = useState('');
  const [supportId, setSupportId] = useState('');
  const [customerId, setCustomerId] = useState('');

  const [salesOptions, setSalesOptions] = useState<Option[]>([{ value: '', label: 'All sales agents' }]);
  const [supportOptions, setSupportOptions] = useState<Option[]>([{ value: '', label: 'All support' }]);
  const [customerOptions, setCustomerOptions] = useState<Option[]>([{ value: '', label: 'All customers' }]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res: any = await api.get('/users?page=1&limit=200');
        const list: any[] = res?.data?.users ?? res?.users ?? [];
        const sales = list.filter((u: any) => u?.role === 'sales').map((u: any) => ({ value: u._id, label: u.name || u.email }));
        const support = list.filter((u: any) => u?.role === 'support').map((u: any) => ({ value: u._id, label: u.name || u.email }));
        setSalesOptions(prev => [prev[0], ...sales]);
        setSupportOptions(prev => [prev[0], ...support]);
      } catch {}
    };
    loadUsers();
  }, []);

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const res: any = await api.get('/admin/customers?page=1&limit=200');
        const payload = res?.data ?? res;
        const list: any[] = payload?.customers || payload?.data?.customers || [];
        setCustomerOptions([{ value: '', label: 'All customers' }, ...list.map((c: any) => ({ value: c._id, label: c.name || c.company_name || c.email }))]);
      } catch {}
    };
    loadCustomers();
  }, []);

  const query = useMemo(() => {
    const params: Record<string, string> = { page: String(page), limit: '10' };
    if (search) params.search = search;
    if (status) params.status = status;
    if (salesId) params.sales_id = salesId;
    if (supportId) params.support_id = supportId;
    if (customerId) params.customer_id = customerId;
    const qs = new URLSearchParams(params).toString();
    return `/admin/projects?${qs}`;
  }, [page, search, status, salesId, supportId, customerId]);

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
        setError(e?.message || 'Failed to load sales');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query]);

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
          <h1 className="text-white text-xl font-semibold">Sales</h1>
          <div className="flex flex-col md:flex-row md:flex-wrap gap-3 w-full min-w-0">
            <div className="md:w-56 min-w-0 max-w-full"><Input value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} placeholder="Search projects..." /></div>
            <div className="md:w-40 min-w-0 max-w-full"><Select value={status} onChange={(v) => { setPage(1); setStatus(v); }} options={statusOptions} /></div>
            <div className="md:w-48 min-w-0 max-w-full"><Select value={salesId} onChange={(v) => { setPage(1); setSalesId(v); }} options={salesOptions} /></div>
            <div className="md:w-48 min-w-0 max-w-full"><Select value={supportId} onChange={(v) => { setPage(1); setSupportId(v); }} options={supportOptions} /></div>
            <div className="md:w-56 min-w-0 max-w-full"><Select value={customerId} onChange={(v) => { setPage(1); setCustomerId(v); }} options={customerOptions} /></div>
          </div>
        </div>

        {error && <div className="px-4 py-3 text-red-400 border-b border-grey/50">{error}</div>}

        <div className="overflow-x-auto">
          <table className="min-w-full table-fixed">
            <thead className="text-left text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium w-44">Customer</th>
                <th className="px-4 py-3 font-medium w-40">Support</th>
                <th className="px-4 py-3 font-medium w-40">Sales Agent</th>
                <th className="px-4 py-3 font-medium w-64">Project</th>
                <th className="px-4 py-3 font-medium w-36">Sale Amount</th>
                <th className="px-4 py-3 font-medium w-32">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (<tr><td className="px-4 py-6 text-white/60" colSpan={6}>Loading...</td></tr>)}
              {!loading && projects.length === 0 && (<tr><td className="px-4 py-6 text-white/60" colSpan={6}>No sales found.</td></tr>)}
              {projects.map((p) => (
                <tr key={p._id} className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => navigate(`/admin/projects/${p._id}`)}>
                  <td className="px-4 py-3 text-white whitespace-nowrap overflow-hidden text-ellipsis">{p.customer_id?.name || p.customer_id?.company_name || '-'}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{p.support_id?.name || '-'}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{p.sales_id?.name || '-'}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{p.name}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{p.sale_price != null ? `$${p.sale_price.toLocaleString()}` : '-'}</td>
                  <td className="px-4 py-3 text-white/70 capitalize whitespace-nowrap overflow-hidden text-ellipsis">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-grey/50">
          <button disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">Previous</button>
          <div className="text-white/60 text-sm">Page {page} of {pages}</div>
          <button disabled={page >= pages} onClick={() => setPage(p => Math.min(pages, p + 1))} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">Next</button>
        </div>
      </div>
    </div>
  );
};

export default SalesPage;
