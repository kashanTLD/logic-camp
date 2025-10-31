import React from 'react';
import { Link } from 'react-router-dom';

type Props = {
  projectName: string;
  customerName: string;
  onOpenUpsells: () => void;
  onOpenRecurrings: () => void;
};

const HeaderBar: React.FC<Props> = ({ projectName, customerName, onOpenUpsells, onOpenRecurrings }) => {
  return (
    <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-white text-xl font-semibold">{projectName}</h1>
        <div className="text-white/60 text-sm">Customer: {customerName}</div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onOpenUpsells}
          className="inline-flex items-center px-3 py-1.5 rounded-md border text-aqua border-aqua/40 hover:bg-aqua/10 hover:border-aqua/60 transition-all duration-200"
        >
          Upsells
        </button>
        <button
          onClick={onOpenRecurrings}
          className="inline-flex items-center px-3 py-1.5 rounded-md border text-purple border-purple/40 hover:bg-purple/10 hover:border-purple/60 transition-all duration-200"
        >
          Recurrings
        </button>
        <Link
          to="/admin/projects"
          className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:bg-white/5 hover:border-white/40 transition-all duration-200"
        >
          Back
        </Link>
      </div>
    </div>
  );
};

export default HeaderBar;
