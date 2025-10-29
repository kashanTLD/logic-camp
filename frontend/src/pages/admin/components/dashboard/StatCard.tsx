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
    <div className="bg-grey/80 p-6 rounded-lg shadow-md border border-grey/50 transition-transform hover:scale-105 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <p className={`text-sm font-medium ${color}`}>{title}</p>
        {icon && <div className="text-white/70">{icon}</div>}
      </div>
      <h2 className="text-2xl font-bold text-white mt-2">{total}</h2>
      {active !== undefined && (
        <p className="text-sm text-white/70 mt-1">
          Active: <span className={color}>{active}</span>
        </p>
      )}
    </div>
  );
};

export default StatCard;
