import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../../../../shared/api';
import { toast } from 'sonner';

interface EmployeeItem {
  _id: string;
  email: string;
  role: 'admin' | 'sales' | 'closer' | 'support' | 'tech' | 'manager';
  name: string;
  phone_number?: string;
  department?: string;
  designation?: string;
  is_active: boolean;
}

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full ${props.className || ''}`} />
);

const Select: React.FC<{ value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }> = ({ value, onChange, options }) => (
  <select className="bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-2 py-2 w-full" value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map(o => (<option key={o.value || o.label} value={o.value}>{o.label}</option>))}
  </select>
);

const roleOptions = [
  { value: '', label: 'All roles' },
  { value: 'admin', label: 'Admin' },
  { value: 'manager', label: 'Manager' },
  { value: 'sales', label: 'Sales' },
  { value: 'closer', label: 'Closer' },
  { value: 'support', label: 'Support' },
  { value: 'tech', label: 'Tech' },
];

const EmployeesPage: React.FC = () => {
  const [users, setUsers] = useState<EmployeeItem[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // client filters
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [activeOnly, setActiveOnly] = useState(false);

  // modal state
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<EmployeeItem | null>(null);

  // form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [formRole, setFormRole] = useState<'admin' | 'sales' | 'closer' | 'support' | 'tech' | 'manager'>('sales');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [designation, setDesignation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const resetForm = () => {
    setEditing(null);
    setEmail('');
    setPassword('');
    setName('');
    setFormRole('sales');
    setPhone('');
    setDepartment('');
    setDesignation('');
  };

  const openAdd = () => { resetForm(); setShowModal(true); };
  const openEdit = (u: EmployeeItem) => {
    setEditing(u);
    setEmail(u.email);
    setPassword('');
    setName(u.name);
    setFormRole(u.role);
    setPhone(u.phone_number || '');
    setDepartment(u.department || '');
    setDesignation(u.designation || '');
    setIsActive(!!u.is_active);
    setShowModal(true);
  };

  const query = useMemo(() => `/admin/users?page=${page}&limit=20`, [page]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res: any = await api.get(query);
        const payload = res?.data ?? res;
        const list: EmployeeItem[] = payload?.users || payload?.data?.users || [];
        setUsers(list);
        setPages(payload?.pagination?.pages || payload?.data?.pagination?.pages || 1);
      } catch (e: any) {
        setError(e?.message || 'Failed to load employees');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query]);

  const filteredUsers = users.filter(u => {
    if (role && u.role !== (role as any)) return false;
    if (activeOnly && !u.is_active) return false;
    if (search) {
      const s = search.toLowerCase();
      if (!(u.name?.toLowerCase().includes(s) || u.email?.toLowerCase().includes(s) || u.department?.toLowerCase().includes(s) || u.designation?.toLowerCase().includes(s))) return false;
    }
    return true;
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editing) {
        // update limited fields
        await api.put(`/users/${editing._id}`, {
          name,
          department,
          designation,
          phone_number: phone || undefined,
        });
        // handle activation state change
        if (isActive !== editing.is_active) {
          if (isActive) {
            await api.put(`/admin/users/${editing._id}/activate`);
          } else {
            await api.delete(`/admin/users/${editing._id}`);
          }
        }
        toast.success('Employee updated');
      } else {
        if (!email.trim() || !password.trim() || !name.trim()) {
          toast.error('Email, password and name are required');
          setSubmitting(false);
          return;
        }
        await api.post('/admin/users', {
          email: email.trim(),
          password: password.trim(),
          name: name.trim(),
          role: formRole,
          department: department || undefined,
          designation: designation || undefined,
          is_active: isActive,
        });
        toast.success('Employee added');
      }

      // refresh
      resetForm();
      setShowModal(false);
      const res: any = await api.get(`/admin/users?page=${page}&limit=20`);
      const payload = res?.data ?? res;
      setUsers(payload?.users || payload?.data?.users || []);
      setPages(payload?.pagination?.pages || payload?.data?.pagination?.pages || 1);
    } catch (err: any) {
      toast.error(err?.message || 'Failed to save employee');
    } finally {
      setSubmitting(false);
    }
  };

  const onDeactivate = async (u: EmployeeItem) => {
    if (!confirm(`Deactivate ${u.name || u.email}?`)) return;
    try {
      await api.delete(`/admin/users/${u._id}`);
      toast.success('Employee deactivated');
      setUsers(prev => prev.map(x => x._id === u._id ? { ...x, is_active: false } : x));
    } catch (err: any) {
      toast.error(err?.message || 'Failed to deactivate');
    }
  };

  const onActivate = async (u: EmployeeItem) => {
    try {
      await api.put(`/admin/users/${u._id}/activate`);
      toast.success('Employee activated');
      setUsers(prev => prev.map(x => x._id === u._id ? { ...x, is_active: true } : x));
    } catch (err: any) {
      toast.error(err?.message || 'Failed to activate');
    }
  };

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-white text-xl font-semibold">Employees</h1>
          <div className="flex gap-3 w-full md:w-auto">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employees..." />
            <div className="w-44"><Select value={role} onChange={setRole} options={roleOptions} /></div>
            <label className="flex items-center gap-2 text-white/70 text-sm">
              <input type="checkbox" checked={activeOnly} onChange={(e) => setActiveOnly(e.target.checked)} /> Active only
            </label>
            <button type="button" onClick={openAdd} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Add</button>
          </div>
        </div>

        {error && <div className="px-4 py-3 text-red-400 border-b border-grey/50">{error}</div>}

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-left text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Designation</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (<tr><td className="px-4 py-6 text-white/60" colSpan={7}>Loading...</td></tr>)}
              {!loading && filteredUsers.length === 0 && (<tr><td className="px-4 py-6 text-white/60" colSpan={7}>No employees found.</td></tr>)}
              {filteredUsers.map(u => (
                <tr key={u._id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-white">{u.name}</td>
                  <td className="px-4 py-3 text-white/70">{u.email}</td>
                  <td className="px-4 py-3 text-white/70 capitalize">{u.role}</td>
                  <td className="px-4 py-3 text-white/70">{u.department || '-'}</td>
                  <td className="px-4 py-3 text-white/70">{u.designation || '-'}</td>
                  <td className="px-4 py-3 text-white/70">{u.is_active ? 'Active' : 'Inactive'}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(u)} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Edit</button>
                      {u.is_active ? (
                        <button onClick={() => onDeactivate(u)} className="px-2 py-1 rounded border border-red/40 text-red-300 hover:text-red-200 hover:border-red-300">Deactivate</button>
                      ) : (
                        <button onClick={() => onActivate(u)} className="px-2 py-1 rounded border border-aqua/40 text-aqua hover:border-aqua">Activate</button>
                      )}
                    </div>
                  </td>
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

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-grey/90 border border-grey/50 rounded-lg w-full max-w-2xl overflow-hidden">
            <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
              <h2 className="text-white text-lg font-semibold">{editing ? 'Edit Employee' : 'Add Employee'}</h2>
              <button onClick={() => setShowModal(false)} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Close</button>
            </div>
            <form onSubmit={onSubmit} className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {!editing && (
                <>
                  <div>
                    <label className="block text-white/70 text-sm mb-1">Email *</label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-1">Password *</label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                  </div>
                </>
              )}
              <div>
                <label className="block text-white/70 text-sm mb-1">Name *</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Role *</label>
                <Select value={formRole} onChange={(v) => setFormRole(v as any)} options={roleOptions.filter(r => r.value).map(r => ({ value: r.value, label: r.label }))} />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Department</label>
                <Input value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Department" />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-1">Designation</label>
                <Input value={designation} onChange={(e) => setDesignation(e.target.value)} placeholder="Designation" />
              </div>
              {editing && (
                <label className="flex items-center gap-2 text-white/70 text-sm">
                  <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} /> Active
                </label>
              )}
              <div>
                <label className="block text-white/70 text-sm mb-1">Phone</label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1..." />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button disabled={submitting} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 disabled:opacity-40 hover:text-white hover:border-white/40 transition-colors">
                  {editing ? (submitting ? 'Saving...' : 'Save Changes') : (submitting ? 'Adding...' : 'Add Employee')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeesPage;
