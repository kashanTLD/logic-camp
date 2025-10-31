import React, { useEffect, useState } from 'react';
import { type TaskDetail, type TaskStatus } from '../../../../../shared/api/tasks';

type Props = {
  open: boolean;
  task: TaskDetail | null;
  onClose: () => void;
  onSave: (payload: {
    title: string;
    description?: string;
    comments?: string;
    status: TaskStatus;
    est_time?: number;
  }) => Promise<void> | void;
};

const EditTaskModal: React.FC<Props> = ({ open, task, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [comments, setComments] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [estTime, setEstTime] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && task) {
      setTitle(task.title || '');
      setDescription((task as any).description || '');
      setComments((task as any).comments || '');
      setStatus((task.status as TaskStatus) || 'todo');
      setEstTime(task.est_time != null ? String(task.est_time) : '');
      setError(null);
    }
  }, [open, task]);

  

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    try {
      setSubmitting(true);
      await onSave({
        title: title.trim(),
        description: description || undefined,
        comments: comments || undefined,
        status,
        est_time: estTime ? parseFloat(estTime) : undefined,
      });
      onClose();
    } catch (e: any) {
      setError(e?.message || 'Failed to save task');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open || !task) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-2xl overflow-hidden">
        <form onSubmit={submit}>
          <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
            <div className="text-white font-medium">Edit Task</div>
            <button type="button" onClick={onClose} className="text-white/70 hover:text-white">✕</button>
          </div>

          <div className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-4">
              <label className="block text-white/70 text-sm mb-1">Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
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
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            <div className="md:col-span-4">
              <label className="block text-white/70 text-sm mb-1">Comments</label>
              <textarea value={comments} onChange={(e) => setComments(e.target.value)} rows={4} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            {error && <div className="md:col-span-4 text-red-400 text-sm">{error}</div>}
          </div>

          <div className="px-4 py-3 border-t border-grey/50 flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
            <button disabled={submitting} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 disabled:opacity-50">
              {submitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
