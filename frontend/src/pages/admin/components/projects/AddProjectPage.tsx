import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../../../shared/api';
import { toast } from 'sonner';

interface Option { value: string; label: string }

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full ${props.className || ''}`} />
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full min-h-24 ${props.className || ''}`} />
);

const Select: React.FC<{ value: string; onChange: (v: string) => void; options: Option[] }> = ({ value, onChange, options }) => (
  <select className="bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-2 py-2 w-full" value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map(o => (<option key={o.value || o.label} value={o.value}>{o.label}</option>))}
  </select>
);

const MultiSelect: React.FC<{ values: string[]; onChange: (vs: string[]) => void; options: Option[] }> = ({ values, onChange, options }) => (
  <div className="bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-2 py-2 w-full">
    <div className="flex flex-wrap gap-2">
      {options.map(opt => {
        const checked = values.includes(opt.value);
        return (
          <label key={opt.value} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => {
                const next = e.target.checked ? [...values, opt.value] : values.filter(v => v !== opt.value);
                onChange(next);
              }}
            />
            <span>{opt.label}</span>
          </label>
        );
      })}
    </div>
  </div>
);

const priorities: Option[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

const statuses: Option[] = [
  { value: 'planning', label: 'Planning' },
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'review', label: 'Review' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const AddProjectPage: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [customerQuery, setCustomerQuery] = useState('');
  const [customerOptions, setCustomerOptions] = useState<Option[]>([]);
  const [customerId, setCustomerId] = useState('');

  const [managerOptions, setManagerOptions] = useState<Option[]>([]);
  const [supportOptions, setSupportOptions] = useState<Option[]>([]);
  const [salesOptions, setSalesOptions] = useState<Option[]>([]);
  const [managerId, setManagerId] = useState('');
  const [supportId, setSupportId] = useState('');
  const [salesId, setSalesId] = useState('');

  const [serviceOptions, setServiceOptions] = useState<Option[]>([]);
  const [services, setServices] = useState<string[]>([]);

  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState('planning');

  const [totalAmount, setTotalAmount] = useState<string>('');
  const [salePrice, setSalePrice] = useState<string>('');
  const [mrr, setMrr] = useState<string>('');
  const [mrrDate, setMrrDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load users for manager/support/sales
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res: any = await api.get('/users?page=1&limit=200');
        const list: any[] = res?.data?.users ?? res?.users ?? [];
        setManagerOptions(list.filter(u => u.role === 'manager').map(u => ({ value: u._id, label: u.name || u.email })));
        setSupportOptions(list.filter(u => u.role === 'support').map(u => ({ value: u._id, label: u.name || u.email })));
        setSalesOptions(list.filter(u => u.role === 'sales').map(u => ({ value: u._id, label: u.name || u.email })));
      } catch {}
    };
    loadUsers();
  }, []);

  // Load all services (no search needed)
  useEffect(() => {
    const loadServices = async () => {
      try {
        const res: any = await api.get('/admin/services?page=1&limit=200');
        const payload = res?.data ?? res;
        const list: any[] = Array.isArray(payload) ? payload : (payload?.data ?? []);
        // Backend expects service names when creating a project
        setServiceOptions(list.map((s: any) => ({ value: s.name, label: s.name })));
      } catch {}
    };
    loadServices();
  }, []);

  // Customer typeahead
  useEffect(() => {
    const controller = new AbortController();
    const run = async () => {
      if (customerQuery.trim().length < 2) { setCustomerOptions([]); return; }
      try {
        const res: any = await api.get(`/admin/customers/search?q=${encodeURIComponent(customerQuery)}`);
        const list: any[] = res?.data?.customers ?? res?.customers ?? [];
        setCustomerOptions(list.map(c => ({ value: c._id, label: c.name || c.company_name || c.email })));
      } catch {}
    };
    const t = setTimeout(run, 250);
    return () => { clearTimeout(t); controller.abort(); };
  }, [customerQuery]);

  const canSubmit = useMemo(() => {
    if (!name || !customerId || !managerId || !supportId || !salesId) return false;
    if (mrrDate) {
      const n = Number(mrrDate);
      if (!Number.isInteger(n) || n < 1 || n > 31) return false;
    }
    if (endDate) {
      const d = new Date(endDate);
      if (Number.isNaN(d.getTime()) || d <= new Date()) return false;
    }
    const money = [totalAmount, salePrice, mrr].filter(Boolean).map(Number);
    if (money.some(v => isNaN(v) || v < 0)) return false;
    return true;
  }, [name, customerId, managerId, supportId, salesId, mrrDate, endDate, totalAmount, salePrice, mrr]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);
    try {
      const body: any = {
        customer_id: customerId,
        manager_id: managerId,
        support_id: supportId,
        sales_id: salesId,
        name,
        description,
        status,
        services,
        total_amount: totalAmount ? Number(totalAmount) : undefined,
        sale_price: salePrice ? Number(salePrice) : undefined,
        monthly_recurring_amount: mrr ? Number(mrr) : undefined,
        monthly_recurring_date: mrrDate ? Number(mrrDate) : undefined,
        end_date: endDate || undefined,
        priority,
      };
      const res: any = await api.post('/admin/projects', body);
      const payload = res?.data ?? res;
      const id = payload?.project?._id || payload?.data?.project?._id || payload?._id;
      toast.success('Project created successfully');
      if (id) navigate(`/admin/projects/${id}`);
      else navigate('/admin/projects');
    } catch (e: any) {
      const msg = e?.message || 'Failed to create project';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-4">
      <Link className="text-white/80 hover:text-white transition-colors mb-5 block" to="/admin/projects">Back to Projects</Link>
      <form onSubmit={onSubmit} className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
          <h1 className="text-white text-xl font-semibold">Add Project</h1>
          <button disabled={!canSubmit || submitting} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">
            {submitting ? 'Creating...' : 'Create Project'}
          </button>
        </div>

        {error && <div className="px-4 py-3 text-red-400">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <div>
            <label className="block text-white/70 text-sm mb-1">Project Name *</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Customer *</label>
            {!customerId && (
              <Input value={customerQuery} onChange={(e) => setCustomerQuery(e.target.value)} placeholder="Type to search customers..." />
            )}
            {customerOptions.length > 0 && !customerId && (
              <div className="mt-2 bg-black/60 border border-grey/50 rounded">
                {customerOptions.map(opt => (
                  <button type="button" key={opt.value} className="block w-full text-left px-3 py-2 text-white/80 hover:bg-white/5" onClick={() => { setCustomerId(opt.value); setCustomerQuery(opt.label); }}>
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
            {customerId && (
              <div className="flex items-center gap-2">
                <span className="text-white/80 text-sm">{customerQuery}</span>
                <button type="button" className="text-aqua text-sm underline" onClick={() => { setCustomerId(''); setCustomerQuery(''); }}>Change</button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Manager *</label>
            <Select value={managerId} onChange={setManagerId} options={[{ value: '', label: 'Select manager' }, ...managerOptions]} />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Support *</label>
            <Select value={supportId} onChange={setSupportId} options={[{ value: '', label: 'Select support' }, ...supportOptions]} />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Sales *</label>
            <Select value={salesId} onChange={setSalesId} options={[{ value: '', label: 'Select sales' }, ...salesOptions]} />
          </div>

          <div className="md:col-span-2">
            <label className="block text-white/70 text-sm mb-1">Description</label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Priority</label>
            <Select value={priority} onChange={setPriority} options={priorities} />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Status</label>
            <Select value={status} onChange={setStatus} options={statuses} />
          </div>

          <div className="md:col-span-2">
            <label className="block text-white/70 text-sm mb-1">Services</label>
            <MultiSelect values={services} onChange={setServices} options={serviceOptions} />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Total Amount</label>
            <Input type="number" step="0.01" value={totalAmount} onChange={(e) => setTotalAmount(e.target.value)} />
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Sale Price</label>
            <Input type="number" step="0.01" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">Monthly Recurring Amount</label>
            <Input type="number" step="0.01" value={mrr} onChange={(e) => setMrr(e.target.value)} />
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Monthly Recurring Date (1-31)</label>
            <Input type="number" min={1} max={31} value={mrrDate} onChange={(e) => setMrrDate(e.target.value)} />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-1">End Date</label>
            <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProjectPage;
