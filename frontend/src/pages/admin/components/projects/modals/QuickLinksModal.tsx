import React, { useEffect, useState } from 'react';

type QuickLink = { title: string; link: string };

type Props = {
  open: boolean;
  links: QuickLink[];
  submitting: boolean;
  onClose: () => void;
  onChange: (links: QuickLink[]) => void;
  onSubmit: (e: React.FormEvent) => void;
};

const QuickLinksModal: React.FC<Props> = ({ open, links, submitting, onClose, onChange, onSubmit }) => {
  const [local, setLocal] = useState<QuickLink[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setLocal(links && Array.isArray(links) ? links : []);
      setError(null);
    }
  }, [open, links]);

  const setRow = (idx: number, patch: Partial<QuickLink>) => {
    const copy = [...local];
    copy[idx] = { ...(copy[idx] || { title: '', link: '' }), ...patch } as QuickLink;
    setLocal(copy);
    onChange(copy);
  };

  const addRow = () => {
    const copy = [...local, { title: '', link: '' }];
    setLocal(copy);
    onChange(copy);
  };

  const removeRow = (idx: number) => {
    const copy = local.filter((_, i) => i !== idx);
    setLocal(copy);
    onChange(copy);
  };

  const validate = (): boolean => {
    // Basic client-side validation
    for (const { title, link } of local) {
      if (!title?.trim()) { setError('Each link must have a title'); return false; }
      if (!link?.trim()) { setError('Each link must have a URL'); return false; }
      if (!/^https?:\/\//i.test(link)) { setError('Links must start with http or https'); return false; }
    }
    setError(null);
    return true;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(e);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-3xl overflow-hidden">
        <form onSubmit={submit}>
          <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
            <div className="text-white font-medium">Quick Links</div>
            <button type="button" onClick={onClose} className="text-white/70 hover:text-white">✕</button>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-white/80 text-sm">Add useful links for this project</div>
              <button type="button" onClick={addRow} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 text-sm">Add Link</button>
            </div>

            {local.length === 0 && (
              <div className="text-white/60 text-sm">No links yet. Click "Add Link" to create one.</div>
            )}

            <div className="space-y-2">
              {local.map((row, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-7 gap-2 items-end">
                  <div className="md:col-span-2">
                    <label className="block text-white/70 text-sm mb-1">Title</label>
                    <input
                      value={row.title}
                      onChange={(e) => setRow(idx, { title: e.target.value })}
                      className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90"
                      placeholder="e.g., Docs"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label className="block text-white/70 text-sm mb-1">Link</label>
                    <input
                      value={row.link}
                      onChange={(e) => setRow(idx, { link: e.target.value })}
                      className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="md:col-span-1 flex items-end">
                    <button type="button" onClick={() => removeRow(idx)} className="w-full px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Remove</button>
                  </div>
                </div>
              ))}
            </div>

            {error && <div className="text-red-400 text-sm">{error}</div>}
          </div>

          <div className="px-4 py-3 border-t border-grey/50 flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
            <button disabled={submitting} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 disabled:opacity-60">
              {submitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuickLinksModal;
