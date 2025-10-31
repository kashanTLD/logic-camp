import React from 'react';

type Props = { services: string[] };

const ServicesCard: React.FC<Props> = ({ services }) => {
  return (
    <div className="bg-black/20 rounded-md border border-white/10 p-4 hover:border-white/20 hover:shadow-lg hover:shadow-aqua/10 transition-all">
      <div className="text-white font-medium mb-2">Services</div>
      <div className="flex flex-wrap gap-2">
        {services.length === 0 && <span className="text-white/60 text-sm">-</span>}
        {services.map((s: string, i: number) => (
          <span
            key={`${s}-${i}`}
            className="text-xs px-2 py-1 rounded border border-white/10 text-white/80 hover:border-aqua/40 hover:text-aqua hover:bg-aqua/5 transition-all hover:-translate-y-0.5"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ServicesCard;
