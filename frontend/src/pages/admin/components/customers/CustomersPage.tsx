import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../../../../shared/api';
import { toast } from 'sonner';

interface CustomerItem {
  _id: string;
  name: string;
  company_name?: string;
  email?: string;
  phone_number?: string;
  status: 'active' | 'inactive' | 'potential';
  notes?: string;
}

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full ${props.className || ''}`} />
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full min-h-24 ${props.className || ''}`} />
);

const Select: React.FC<{ value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }> = ({ value, onChange, options }) => (
  <select className="bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-2 py-2 w-full" value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map(o => (<option key={o.value || o.label} value={o.value}>{o.label}</option>))}
  </select>
);

const statusOptions = [
  { value: '', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'potential', label: 'Potential' },
  { value: 'inactive', label: 'Inactive' },
];

const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<CustomerItem[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  // Add/Edit form state
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<null | CustomerItem>(null);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [custStatus, setCustStatus] = useState<'active' | 'inactive' | 'potential'>('potential');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setEditing(null);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setCustStatus('potential');
    setNotes('');
  };

  const openAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const openEdit = (c: CustomerItem) => {
    setEditing(c);
    setName(c.name || '');
    setCompany(c.company_name || '');
    setEmail(c.email || '');
    setPhone(c.phone_number || '');
    setCustStatus(c.status);
    setNotes(c.notes || '');
    setShowModal(true);
  };

  const query = useMemo(() => {
    const params: Record<string, string> = { page: String(page), limit: '20' };
    if (search) params.search = search;
    if (status) params.status = status;
    return `/admin/customers?${new URLSearchParams(params).toString()}`;
  }, [page, search, status]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res: any = await api.get(query);
        const payload = res?.data ?? res;
        setCustomers(payload?.customers || payload?.data?.customers || []);
        setPages(payload?.pagination?.pages || payload?.data?.pagination?.pages || 1);
      } catch (e: any) {
        setError(e?.message || 'Failed to load customers');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Name is required');
    setSubmitting(true);
    try {
      const body = {
        name: name.trim(),
        company_name: company.trim() || undefined,
        email: email.trim() || undefined,
        phone_number: phone.trim() || undefined,
        status: custStatus,
        notes: notes.trim() || undefined,
      };
      if (editing) {
        await api.put(`/admin/customers/${editing._id}`, body);
        toast.success('Customer updated');
      } else {
        await api.post('/admin/customers', body);
        toast.success('Customer added');
      }
      resetForm();
      setShowModal(false);
      // reload first page when filtering to see new item
      setPage(1);
      const res: any = await api.get(`/admin/customers?page=1&limit=20${search ? `&search=${encodeURIComponent(search)}` : ''}${status ? `&status=${status}` : ''}`);
      const payload = res?.data ?? res;
      setCustomers(payload?.customers || payload?.data?.customers || []);
      setPages(payload?.pagination?.pages || payload?.data?.pagination?.pages || 1);
    } catch (err: any) {
      toast.error(err?.message || 'Failed to save customer');
    } finally {
      setSubmitting(false);
    }
  };

  const onDelete = async (id: string) => {
    if (!confirm('Delete this customer?')) return;
    try {
      await api.delete(`/admin/customers/${id}`);
      toast.success('Customer deleted');
      setCustomers(prev => prev.filter(c => c._id !== id));
    } catch (err: any) {
      toast.error(err?.message || 'Failed to delete customer');
    }
  };

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-white text-xl font-semibold">Customers</h1>
          <div className="flex gap-3 w-full md:w-auto">
            <Input value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} placeholder="Search customers..." />
            <div className="w-48">
              <Select value={status} onChange={(v) => { setPage(1); setStatus(v); }} options={statusOptions} />
            </div>
            <button type="button" onClick={openAdd} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Add</button>
          </div>
        </div>

        {error && <div className="px-4 py-3 text-red-400 border-b border-grey/50">{error}</div>}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-left text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={6}>Loading...</td></tr>
              )}
              {!loading && customers.length === 0 && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={6}>No customers found.</td></tr>
              )}
              {customers.map((c) => (
                <tr key={c._id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-white">{c.name}</td>
                  <td className="px-4 py-3 text-white/70">{c.company_name || '-'}</td>
                  <td className="px-4 py-3 text-white/70">{c.email || '-'}</td>
                  <td className="px-4 py-3 text-white/70">{c.phone_number || '-'}</td>
                  <td className="px-4 py-3 text-white/70 capitalize">{c.status}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(c)} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Edit</button>
                      <button onClick={() => onDelete(c._id)} className="px-2 py-1 rounded border border-red/40 text-red-300 hover:text-red-200 hover:border-red-300">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-grey/50">
          <button disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">Previous</button>
          <div className="text-white/60 text-sm">Page {page} of {pages}</div>
          <button disabled={page >= pages} onClick={() => setPage(p => Math.min(pages, p + 1))} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">Next</button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-grey/90 border border-grey/50 rounded-lg w-full max-w-2xl overflow-hidden">
            <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
              <h2 className="text-white text-lg font-semibold">{editing ? 'Edit Customer' : 'Add Customer'}</h2>
              <button onClick={() => { setShowModal(false); }} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Close</button>
            </div>
            <form onSubmit={onSubmit} className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white/70 text-sm mb-1">Name *</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Customer name" />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Company</label>
                <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Email</label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Phone</label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1..." />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Status</label>
                <Select value={custStatus} onChange={(v) => setCustStatus(v as any)} options={statusOptions.filter(s => s.value)} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-white/70 text-sm mb-1">Notes</label>
                <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Internal notes" />
              </div>
              <div className="md:col-span-3 flex justify-end">
                <button disabled={submitting} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">
                  {editing ? (submitting ? 'Saving...' : 'Save Changes') : (submitting ? 'Adding...' : 'Add Customer')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomersPage;
