import React from 'react';

interface Props {
  open: boolean;
  selectedRecurring: any | null;
  date: string; // ISO date string: YYYY-MM-DD
  amount: string;
  message: string;
  submitting: boolean;
  onClose: () => void;
  onChangeDate: (v: string) => void;
  onChangeAmount: (v: string) => void;
  onChangeMessage: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const EditRecurringModal: React.FC<Props> = ({
  open,
  selectedRecurring,
  date,
  amount,
  message,
  submitting,
  onClose,
  onChangeDate,
  onChangeAmount,
  onChangeMessage,
  onSubmit,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
          <div className="text-white font-medium">Edit Recurring</div>
          <button onClick={onClose} className="text-white/70 hover:text-white">✕</button>
        </div>
        <div className="p-4">
          <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            
            <div>
              <label className="block text-white/70 text-sm mb-1">Date</label>
              <input
                type="date"
                className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90"
                value={date}
                onChange={(e) => onChangeDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-1">Amount</label>
              <input
                type="number"
                step="0.01"
                className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90"
                value={amount}
                onChange={(e) => onChangeAmount(e.target.value)}
                required
              />
            </div>
            <div className="md:col-span-4">
              <label className="block text-white/70 text-sm mb-1">Message</label>
              <input
                type="text"
                className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90"
                value={message}
                onChange={(e) => onChangeMessage(e.target.value)}
                placeholder="Optional"
                maxLength={500}
              />
            </div>
            <div className="md:col-span-4 flex items-center gap-2 justify-end">
              <button type="button" onClick={onClose} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
              <button type="submit" disabled={submitting} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 disabled:opacity-60">{submitting ? 'Saving...' : 'Save Changes'}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditRecurringModal;
