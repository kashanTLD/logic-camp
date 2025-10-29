import React, { useEffect, useState } from 'react';
import { api } from '../../../../shared/api';
import { toast } from 'sonner';

interface ServiceItem {
  _id: string;
  name: string;
  description?: string;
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

  const load = async () => {
    setLoading(true);
    try {
      const res: any = await api.get('/admin/services');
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
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={2}>Loading...</td></tr>
              )}
              {!loading && services.length === 0 && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={2}>No services found.</td></tr>
              )}
              {services.map((s) => (
                <tr key={s._id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-white">{(s as any).name || s.name}</td>
                  <td className="px-4 py-3 text-white/70">{(s as any).description || s.description || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
