import React, { useState } from 'react';

export interface ProjectRecurringEntry {
  _id?: string;
  date: string | Date;
  amount: number;
  message?: string;
  created_at?: string;
}

interface Props {
  open: boolean;
  loading: boolean;
  recurrings: ProjectRecurringEntry[];
  submitting?: boolean;
  onClose: () => void;
  onCreate: (payload: { date: string; amount: number; message?: string }) => Promise<void> | void;
  onDelete: (id: string) => Promise<void> | void;
  onEdit?: (entry: ProjectRecurringEntry) => void;
}

const formatDate = (iso: string | Date | undefined) => {
  if (!iso) return '-';
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const RecurringsModal: React.FC<Props> = ({ open, loading, recurrings, submitting, onClose, onCreate, onDelete, onEdit }) => {
  const [date, setDate] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  if (!open) return null;

  const doCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !amount) return;
    await onCreate({ date, amount: parseFloat(amount), message: message || undefined });
    setDate('');
    setAmount('');
    setMessage('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-3xl overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
          <div className="text-white font-medium">Project Recurrings</div>
          <button onClick={onClose} className="text-white/70 hover:text-white">✕</button>
        </div>
        <div className="p-4 space-y-4">
          <form onSubmit={doCreate} className="flex flex-col md:flex-row gap-2">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-black/30 border border-white/10 rounded px-2 py-1 text-white" />
            <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" className="bg-black/30 border border-white/10 rounded px-2 py-1 text-white" />
            <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message (optional)" className="flex-1 bg-black/30 border border-white/10 rounded px-2 py-1 text-white" />
            <button disabled={submitting} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors disabled:opacity-50">Add</button>
          </form>

          {loading ? (
            <div className="text-white/80">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="text-left text-white/60 text-sm">
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Amount</th>
                    <th className="px-4 py-2">Message</th>
                    <th className="px-4 py-2"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-grey/50">
                  {recurrings.length === 0 && (
                    <tr><td className="px-4 py-6 text-white/60" colSpan={4}>No recurrings.</td></tr>
                  )}
                  {recurrings.map((r) => (
                    <tr key={(r as any)._id || `${r.date}-${r.amount}`} className="hover:bg-white/5">
                      <td className="px-4 py-2 text-white/80">{formatDate(r.date)}</td>
                      <td className="px-4 py-2 text-white/80">{r.amount}</td>
                      <td className="px-4 py-2 text-white/60">{r.message || '-'}</td>
                      <td className="px-4 py-2 text-right space-x-3">
                        {onEdit && (
                          <button onClick={() => onEdit(r)} className="text-aqua hover:text-white text-sm">Edit</button>
                        )}
                        {(r as any)._id && (
                          <button onClick={() => onDelete((r as any)._id!)} className="text-red-300 hover:text-red-200 text-sm">Delete</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecurringsModal;
