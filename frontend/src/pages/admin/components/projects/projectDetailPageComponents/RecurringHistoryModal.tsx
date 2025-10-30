import React from 'react';

interface Entry { year: number; month: number; status: string; updated_at?: string; note?: string }

interface Props {
  open: boolean;
  loading: boolean;
  history: Entry[];
  onClose: () => void;
}

const formatDate = (iso: string | Date | undefined) => {
  if (!iso) return '-';
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const RecurringHistoryModal: React.FC<Props> = ({ open, loading, history, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-3xl overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
          <div className="text-white font-medium">Recurring History</div>
          <button onClick={onClose} className="text-white/70 hover:text-white">✕</button>
        </div>
        <div className="p-4">
          {loading ? (
            <div className="text-white/80">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="text-left text-white/60 text-sm">
                    <th className="px-4 py-2">Year</th>
                    <th className="px-4 py-2">Month</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Updated</th>
                    <th className="px-4 py-2">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-grey/50">
                  {history.length === 0 && (
                    <tr><td className="px-4 py-6 text-white/60" colSpan={5}>No entries.</td></tr>
                  )}
                  {history.map((r, idx) => (
                    <tr key={`${r.year}-${r.month}-${idx}`} className="hover:bg-white/5">
                      <td className="px-4 py-2 text-white/80">{r.year}</td>
                      <td className="px-4 py-2 text-white/80">{r.month}</td>
                      <td className="px-4 py-2 text-white/80 capitalize">{r.status}</td>
                      <td className="px-4 py-2 text-white/60">{formatDate(r.updated_at as any)}</td>
                      <td className="px-4 py-2 text-white/60">{r.note || '-'}</td>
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

export default RecurringHistoryModal;
