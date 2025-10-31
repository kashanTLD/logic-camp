import React, { useEffect, useMemo, useState } from 'react';
import { listProjectServices, type ProjectServiceMapping } from '../../../../../shared/api/projectServices';
import { listUsers, type User } from '../../../../../shared/api/users';
import { createTask, type TaskStatus } from '../../../../../shared/api/tasks';

type Props = {
  projectId: string;
  open: boolean;
  onClose: () => void;
  onCreated: () => void; // callback to refresh tasks list
};

const AddTaskModal: React.FC<Props> = ({ projectId, open, onClose, onCreated }) => {
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [services, setServices] = useState<ProjectServiceMapping[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  // form fields
  const [title, setTitle] = useState('');
  const [projectServiceId, setProjectServiceId] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [estTime, setEstTime] = useState('');
  const [description, setDescription] = useState('');
  const [comments, setComments] = useState('');
  const [userSearch, setUserSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      if (!open) return;
      setLoading(true);
      setError(null);
      try {
        const [svc, u] = await Promise.all([
          listProjectServices(projectId),
          listUsers(1, 100),
        ]);
        setServices(svc || []);
        setUsers(u.users || []);
      } catch (e: any) {
        setError(e?.message || 'Failed to load form data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [open, projectId]);

  const techUsers = useMemo(() => {
    const normalized = (users || []).filter(u => (u.role || '').toLowerCase() === 'tech');
    if (!userSearch) return normalized;
    const q = userSearch.toLowerCase();
    return normalized.filter(u => (u.name || '').toLowerCase().includes(q));
  }, [users, userSearch]);

  const resetForm = () => {
    setTitle('');
    setProjectServiceId('');
    setAssigneeId('');
    setStatus('todo');
    setEstTime('');
    setDescription('');
    setComments('');
    setUserSearch('');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectServiceId || !title.trim()) {
      setError('Title and Service are required');
      return;
    }
    try {
      setSubmitting(true);
      await createTask({
        project_service_id: projectServiceId,
        tech_employee_id: assigneeId || undefined,
        title: title.trim(),
        description: description || undefined,
        comments: comments || undefined,
        est_time: estTime ? parseFloat(estTime) : undefined,
        status,
      });
      onCreated();
      resetForm();
      onClose();
    } catch (e: any) {
      setError(e?.message || 'Failed to create task');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
          <div className="text-white font-medium">Add Task</div>
          <button type="button" onClick={onClose} className="text-white/70 hover:text-white">✕</button>
        </div>
        <div className="p-4">
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-4">
              <label className="block text-white/70 text-sm mb-1">Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/70 text-sm mb-1">Service</label>
              <select value={projectServiceId} onChange={(e) => setProjectServiceId(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90">
                <option value="">Select service</option>
                {(services || []).map((m) => (
                  <option key={m._id} value={m._id}>{(m as any)?.service_id?.name || m._id}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/70 text-sm mb-1">Assignee (tech)</label>
              <input
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90 mb-2"
                placeholder="Search tech users"
              />
              <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90">
                <option value="">Unassigned</option>
                {techUsers.map(u => (
                  <option key={u._id} value={u._id}>{u.name || u.email || u._id}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-1">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90">
                <option value="todo">Todo</option>
                <option value="in_progress">In Progress</option>
                <option value="review">Review</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-1">Est. Time (hrs)</label>
              <input value={estTime} onChange={(e) => setEstTime(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            <div className="md:col-span-4">
              <label className="block text-white/70 text-sm mb-1">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            <div className="md:col-span-4">
              <label className="block text-white/70 text-sm mb-1">Comments</label>
              <textarea value={comments} onChange={(e) => setComments(e.target.value)} rows={3} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            {error && <div className="md:col-span-4 text-red-400 text-sm">{error}</div>}
            {loading && <div className="md:col-span-4 text-white/60 text-sm">Loading options...</div>}

            <div className="md:col-span-4 flex items-center gap-2 justify-end pt-1">
              <button type="button" onClick={onClose} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
              <button disabled={submitting} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 disabled:opacity-60">
                {submitting ? 'Creating...' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTaskModal;
