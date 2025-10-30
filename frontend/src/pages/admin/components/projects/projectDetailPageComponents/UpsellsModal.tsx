import React from 'react';

type Upsell = any;

interface Props {
  open: boolean;
  loading: boolean;
  upsells: Upsell[];
  onClose: () => void;
  onAddClick: () => void;
  onEdit: (u: Upsell) => void;
  onDelete: (u: Upsell) => void;
}

const formatDate = (iso: string | Date | undefined) => {
  if (!iso) return '-';
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const UpsellsModal: React.FC<Props> = ({ open, loading, upsells, onClose, onAddClick, onEdit, onDelete }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-3xl overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
          <div className="text-white font-medium">Upsells</div>
          <div className="flex items-center gap-2">
            <button onClick={onAddClick} className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Add Upsell</button>
            <button onClick={onClose} className="text-white/70 hover:text-white">✕</button>
          </div>
        </div>
        <div className="p-4">
          {loading ? (
            <div className="text-white/80">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="text-left text-white/60 text-sm">
                    <th className="px-4 py-2">Service</th>
                    <th className="px-4 py-2">Amount</th>
                    <th className="px-4 py-2">Payment Status</th>
                    <th className="px-4 py-2">Payment Date</th>
                    <th className="px-4 py-2">Comments</th>
                    <th className="px-4 py-2"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-grey/50">
                  {upsells.length === 0 && (
                    <tr><td className="px-4 py-6 text-white/60" colSpan={6}>No upsells.</td></tr>
                  )}
                  {upsells.map((u) => (
                    <tr key={u._id} className="hover:bg-white/5">
                      <td className="px-4 py-2 text-white/80">{u?.service_id?.service_id?.name || '-'}</td>
                      <td className="px-4 py-2 text-white/80">{u.amount ?? '-'}</td>
                      <td className="px-4 py-2 text-white/80 capitalize">{u.payment_status}</td>
                      <td className="px-4 py-2 text-white/60">{u.payment_status === 'paid' && u.payment_date ? formatDate(u.payment_date) : '-'}</td>
                      <td className="px-4 py-2 text-white/60">{u.comments || '-'}</td>
                      <td className="px-4 py-2 text-white/60">
                        <div className="flex items-center gap-2">
                          <button onClick={() => onEdit(u)} className="text-aqua hover:underline">Edit</button>
                          <button onClick={() => onDelete(u)} className="text-red-400 hover:underline">Delete</button>
                        </div>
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

export default UpsellsModal;
