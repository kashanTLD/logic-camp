import React, { useState } from 'react';

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (hours: number) => Promise<void> | void;
};

const AddTimeModal: React.FC<Props> = ({ open, onClose, onSubmit }) => {
  const [hours, setHours] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(hours);
    if (!(val > 0)) {
      setError('Enter a valid positive number');
      return;
    }
    try {
      setSubmitting(true);
      await onSubmit(val);
      onClose();
      setHours('');
      setError(null);
    } catch (e: any) {
      setError(e?.message || 'Failed to add time');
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
            <div className="text-white font-medium">Add Act. time</div>
            <button type="button" onClick={onClose} className="text-white/70 hover:text-white">✕</button>
          </div>
          <div className="p-4 space-y-3">
            <div>
              <label className="block text-white/70 text-sm mb-1">Hours</label>
              <input
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90"
                placeholder="e.g., 1.5"
              />
            </div>
            {error && <div className="text-red-400 text-sm">{error}</div>}
          </div>
          <div className="px-4 py-3 border-t border-grey/50 flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
            <button disabled={submitting} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 disabled:opacity-50">
              {submitting ? 'Adding...' : 'Add Act. time'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTimeModal;
