import React, { useEffect, useMemo, useState } from 'react';
import { listUsers, type User } from '../../../../../shared/api/users';

type Props = {
  open: boolean;
  onClose: () => void;
  onAssign: (techUserId: string) => Promise<void> | void;
  currentAssigneeId?: string;
};

const AssignTaskModal: React.FC<Props> = ({ open, onClose, onAssign, currentAssigneeId }) => {
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');

  useEffect(() => {
    const load = async () => {
      if (!open) return;
      setLoading(true);
      setError(null);
      try {
        const usersRes = await listUsers(1, 100);
        setUsers(Array.isArray(usersRes.users) ? usersRes.users : []);
      } catch (e: any) {
        setError(e?.message || 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [open]);

  const techUsers = useMemo(() => {
    const normalized = (users || []).filter(u => (u.role || '').toLowerCase() === 'tech');
    const filtered = currentAssigneeId ? normalized.filter(u => u._id !== currentAssigneeId) : normalized;
    return filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  }, [users, currentAssigneeId]);

  useEffect(() => {
    if (currentAssigneeId && selectedId === currentAssigneeId) {
      setSelectedId('');
    }
  }, [currentAssigneeId]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) {
      setError('Please select a user');
      return;
    }
    try {
      setSubmitting(true);
      await onAssign(selectedId);
      onClose();
    } catch (e: any) {
      setError(e?.message || 'Failed to assign');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-md overflow-hidden">
        <form onSubmit={submit}>
          <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
            <div className="text-white font-medium">Assign Task</div>
            <button type="button" onClick={onClose} className="text-white/70 hover:text-white">✕</button>
          </div>
          <div className="p-4 space-y-3">
            <div>
              <label className="block text-white/70 text-sm mb-1">Select user</label>
              {loading ? (
                <div className="p-3 text-white/60">Loading users...</div>
              ) : techUsers.length === 0 ? (
                <div className="p-3 text-white/60 border border-white/20 rounded">No matching tech users</div>
              ) : (
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full bg-grey/90 border border-white/20 rounded px-2 py-1.5 text-white/90 focus:border-white/40"
                >
                  <option value="" className="bg-grey/90">Select a user</option>
                  {techUsers.map(u => (
                    <option key={u._id} value={u._id} className="bg-grey/90">{u.name || u.email || u._id}</option>
                  ))}
                </select>
              )}
            </div>
            {error && <div className="text-red-400 text-sm">{error}</div>}
          </div>
          <div className="px-4 py-3 border-t border-grey/50 flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
            <button disabled={submitting || !selectedId} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 disabled:opacity-50">
              {submitting ? 'Assigning...' : 'Assign'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignTaskModal;
