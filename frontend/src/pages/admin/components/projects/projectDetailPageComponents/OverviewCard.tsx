import React from 'react';
import { formatDate } from './utils';

type Props = {
  status: string;
  priority: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
};

const OverviewCard: React.FC<Props> = ({ status, priority, createdAt, updatedAt }) => {
  const statusCls = (() => {
    const s = (status || '').toLowerCase();
    if (s.includes('pending')) return 'bg-purple/10 text-purple border border-purple/30';
    if (s.includes('active') || s.includes('progress')) return 'bg-aqua/10 text-aqua border border-aqua/30';
    if (s.includes('complete') || s.includes('done')) return 'bg-blue/10 text-blue border border-blue/30';
    return 'bg-white/5 text-white/80 border border-white/10';
  })();

  const priorityCls = (() => {
    const p = (priority || '').toLowerCase();
    if (p.includes('high')) return 'bg-red/10 text-red border border-red/30';
    if (p.includes('medium')) return 'bg-purple/10 text-purple border border-purple/30';
    if (p.includes('low')) return 'bg-aqua/10 text-aqua border border-aqua/30';
    return 'bg-white/5 text-white/80 border border-white/10';
  })();

  return (
    <div className="bg-black/20 rounded-md border border-white/10 p-4 hover:border-white/20 hover:shadow-lg hover:shadow-aqua/10 transition-all">
      <div className="text-white font-medium mb-2">Overview</div>
      <div className="text-white/80 text-sm space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-white/60">Status:</span>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs capitalize ${statusCls}`}>{status}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/60">Priority:</span>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs capitalize ${priorityCls}`}>{priority}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/60">Created:</span>
          <span>{formatDate(createdAt as any)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/60">Updated:</span>
          <span>{formatDate(updatedAt as any)}</span>
        </div>
      </div>
    </div>
  );
};

export default OverviewCard;
