import React from 'react';

type Props = {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void> | void;
};

const DeleteBusinessModal: React.FC<Props> = ({ open, onCancel, onConfirm }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-md overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
          <div className="text-white font-medium">Delete Business</div>
          <button type="button" onClick={onCancel} className="text-white/70 hover:text-white">✕</button>
        </div>
        <div className="p-4 text-white/80">
          Are you sure you want to delete this business? This action cannot be undone.
        </div>
        <div className="px-4 py-3 border-t border-grey/50 flex items-center gap-2 justify-end">
          <button type="button" onClick={onCancel} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
          <button onClick={() => onConfirm()} className="px-3 py-1.5 rounded border border-red-400 text-red-300 hover:bg-red-400/10">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBusinessModal;
