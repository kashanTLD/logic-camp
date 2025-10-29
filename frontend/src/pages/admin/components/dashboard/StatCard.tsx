import React from 'react';

interface StatCardProps {
  title: string;
  total: number | string;
  active?: number | string;
  color?: string; // e.g., 'text-aqua', 'text-purple'
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, total, active, color = 'text-aqua', icon }) => {
  return (
    <div className="bg-grey/80 p-6 rounded-lg shadow-md border border-grey/50 transition-transform hover:scale-105">
      <div className="grid grid-cols-2 items-center">
        <div className={`flex items-center justify-center w-14 h-14 rounded-md bg-${color} text-white/80`}>
          {icon}
        </div>
        <div className="flex flex-col justify-center">
          <p className={`text-sm font-medium text-${color}`}>{title}</p>
          <h2 className="text-2xl font-bold text-white mt-1">{total}</h2>
          {active !== undefined && (
            <p className="text-sm text-white/70 mt-1">
              Active: <span className={`text-${color}`}>{active}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
