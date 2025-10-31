import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../../shared/api';

interface RecurringItem {
  _id: string;
  project?: { _id: string; name: string } | null;
  customer?: { _id: string; name?: string; company_name?: string } | null;
  date: string;
  amount: number;
  message?: string;
  created_at: string;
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

const RecurringsPage: React.FC = () => {
  const navigate = useNavigate();

  const [recs, setRecs] = useState<RecurringItem[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // filters
  const [search, setSearch] = useState('');
  const [projectId, setProjectId] = useState('');
  const [customerId, setCustomerId] = useState('');

  // dropdown data
  const [projectOptions, setProjectOptions] = useState<Option[]>([{ value: '', label: 'All projects' }]);
  const [customerOptions, setCustomerOptions] = useState<Option[]>([{ value: '', label: 'All customers' }]);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const res: any = await api.get('/admin/projects?page=1&limit=200');
        const payload = res?.data ?? res;
        const data = payload?.data ?? payload;
        const list: any[] = data?.projects || [];
        setProjectOptions([{ value: '', label: 'All projects' }, ...list.map(p => ({ value: p._id, label: p.name }))]);
      } catch {}
    };
    loadProjects();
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
    if (projectId) params.project_id = projectId;
    if (customerId) params.customer_id = customerId;
    const qs = new URLSearchParams(params).toString();
    return `/admin/recurrings?${qs}`;
  }, [page, search, projectId, customerId]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res: any = await api.get(query);
        const payload = res?.data ?? res;
        const data = payload?.data ?? payload;
        setRecs(data?.recurrings || []);
        setPages(data?.pagination?.pages || 1);
      } catch (e: any) {
        setError(e?.message || 'Failed to load recurrings');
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
          <h1 className="text-white text-xl font-semibold">Recurrings</h1>
          <div className="flex flex-col md:flex-row md:flex-wrap gap-3 w-full min-w-0">
            <div className="md:w-56 min-w-0 max-w-full"><Input value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} placeholder="Search message or project..." /></div>
            <div className="md:w-56 min-w-0 max-w-full"><Select value={projectId} onChange={(v) => { setPage(1); setProjectId(v); }} options={projectOptions} /></div>
            <div className="md:w-56 min-w-0 max-w-full"><Select value={customerId} onChange={(v) => { setPage(1); setCustomerId(v); }} options={customerOptions} /></div>
          </div>
        </div>

        {error && <div className="px-4 py-3 text-red-400 border-b border-grey/50">{error}</div>}

        <div className="overflow-x-auto">
          <table className="min-w-full table-fixed">
            <thead className="text-left text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium w-64">Project</th>
                <th className="px-4 py-3 font-medium w-56">Customer</th>
                <th className="px-4 py-3 font-medium w-40">Date</th>
                <th className="px-4 py-3 font-medium w-32">Amount</th>
                <th className="px-4 py-3 font-medium">Message</th>
                <th className="px-4 py-3 font-medium w-44">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (<tr><td className="px-4 py-6 text-white/60" colSpan={6}>Loading...</td></tr>)}
              {!loading && recs.length === 0 && (<tr><td className="px-4 py-6 text-white/60" colSpan={6}>No recurrings found.</td></tr>)}
              {recs.map((r) => (
                <tr key={r._id} className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => r.project?._id && navigate(`/admin/projects/${r.project._id}`)}>
                  <td className="px-4 py-3 text-white whitespace-nowrap overflow-hidden text-ellipsis">{r.project?.name || '-'}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{r.customer?.name || r.customer?.company_name || '-'}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{new Date(r.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{r.amount != null ? `$${r.amount.toLocaleString()}` : '-'}</td>
                  <td className="px-4 py-3 text-white/70 overflow-hidden text-ellipsis">{r.message || '-'}</td>
                  <td className="px-4 py-3 text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{new Date(r.created_at).toLocaleString()}</td>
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

export default RecurringsPage;
