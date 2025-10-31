import React, { useEffect, useState } from 'react';
import { api } from '../../../../shared/api';
import { toast } from 'sonner';

interface ServiceItem {
  _id: string;
  name: string;
  description?: string;
  is_active?: boolean;
}

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full ${props.className || ''}`} />
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full min-h-24 ${props.className || ''}`} />
);

const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const load = async () => {
    setLoading(true);
    try {
      const res: any = await api.get(`/admin/services?includeInactive=true`);
      const payload = res?.data ?? res;
      const list: any[] = Array.isArray(payload) ? payload : (payload?.data ?? []);
      setServices(list as ServiceItem[]);
    } catch (e) {
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Service name is required');
    setSubmitting(true);
    try {
      await api.post('/admin/services', {
        service_name: name.trim(),
        service_description: description.trim() || undefined,
      });
      toast.success('Service added');
      setName('');
      setDescription('');
      await load();
    } catch (err: any) {
      toast.error(err?.message || 'Failed to add service');
    } finally {
      setSubmitting(false);
    }
  };

  const openEdit = (s: ServiceItem) => {
    setEditing(s);
    setEditName((s as any).name || s.name || '');
    setEditDescription((s as any).description || s.description || '');
    setEditOpen(true);
  };

  const onUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editName.trim()) return toast.error('Service name is required');
    setBusyId(editing._id);
    try {
      await api.put(`/admin/services/catalog/${editing._id}`, {
        name: editName.trim(),
        description: editDescription.trim() || undefined,
      });
      toast.success('Service updated');
      setEditOpen(false);
      setEditing(null);
      await load();
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update service');
    } finally {
      setBusyId(null);
    }
  };

  const onToggleActive = async (s: ServiceItem, toActive: boolean) => {
    setBusyId(s._id);
    try {
      await api.patch(`/admin/services/catalog/${s._id}/active`, { is_active: toActive });
      toast.success(`Service ${toActive ? 'activated' : 'deactivated'}`);
      await load();
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update status');
    } finally {
      setBusyId(null);
    }
  };

  const onDelete = async (s: ServiceItem) => {
    const ok = window.confirm('Are you sure you want to delete this service? This action cannot be undone.');
    if (!ok) return;
    setBusyId(s._id);
    try {
      const res: any = await api.delete(`/admin/services/catalog/${s._id}`);
      const msg = res?.data?.message || 'Service deleted successfully';
      toast.success(msg);
      await load();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to delete service';
      toast.error(msg);
    } finally {
      setBusyId(null);
    }
  };

  const paged = services.slice((page - 1) * pageSize, page * pageSize);
  const pageCount = Math.max(1, Math.ceil(services.length / pageSize));

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
          <h1 className="text-white text-xl font-semibold">Services</h1>
        </div>

        <form onSubmit={onAdd} className="p-4 flex flex-col gap-4 border-b border-grey/50">
          <div>
            <label className="block text-white/70 text-sm mb-1">Service Name *</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. SEO" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-white/70 text-sm mb-1">Description</label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" />
          </div>
          <div className="md:col-span-3 flex justify-end">
            <button disabled={submitting} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">
              {submitting ? 'Adding...' : 'Add Service'}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-left text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Description</th>
                <th className="px-4 py-3 font-medium w-48">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={3}>Loading...</td></tr>
              )}
              {!loading && services.length === 0 && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={3}>No services found.</td></tr>
              )}
              {paged.map((s: any) => (
                <tr key={s._id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-white flex items-center gap-2">
                    <span>{s.name}</span>
                    {s.is_active === false && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white/60">inactive</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-white/70">{s.description || '-'}</td>
                  <td className="px-4 py-3 text-white/70">
                    <div className="flex items-center gap-2">
                      <button disabled={busyId===s._id} onClick={() => openEdit(s)} className="px-2 py-1 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">Edit</button>
                      {s.is_active !== false ? (
                        <button disabled={busyId===s._id} onClick={() => onToggleActive(s, false)} className="px-2 py-1 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">Deactivate</button>
                      ) : (
                        <button disabled={busyId===s._id} onClick={() => onToggleActive(s, true)} className="px-2 py-1 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">Activate</button>
                      )}
                      <button disabled={busyId===s._id} onClick={() => onDelete(s)} className="px-2 py-1 rounded-md border border-red-500/40 text-red-300 disabled:opacity-40 hover:text-red-200 hover:border-red-400 transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-grey/50 text-white/70 text-sm">
          <div>
            Page {page} of {pageCount}
          </div>
          <div className="flex items-center gap-2">
            <button disabled={page<=1} onClick={() => setPage((p) => Math.max(1, p-1))} className="px-2 py-1 rounded-md border border-white/20 disabled:opacity-40">Prev</button>
            <button disabled={page>=pageCount} onClick={() => setPage((p) => Math.min(pageCount, p+1))} className="px-2 py-1 rounded-md border border-white/20 disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>

      {editOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-grey/90 border border-grey/60 rounded-lg w-full max-w-md p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-white text-lg font-semibold">Edit Service</h2>
              <button onClick={() => setEditOpen(false)} className="text-white/60 hover:text-white">✕</button>
            </div>
            <form onSubmit={onUpdate} className="flex flex-col gap-4">
              <div>
                <label className="block text-white/70 text-sm mb-1">Service Name *</label>
                <Input value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="e.g. SEO" />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Description</label>
                <Textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Short description" />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setEditOpen(false)} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Cancel</button>
                <button disabled={busyId===editing?._id} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">{busyId===editing?._id ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
