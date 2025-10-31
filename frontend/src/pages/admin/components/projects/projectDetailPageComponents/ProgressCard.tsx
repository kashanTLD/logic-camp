import React from 'react';

type Props = { progress: number };

const ProgressCard: React.FC<Props> = ({ progress }) => {
  return (
    <div className="bg-black/20 rounded-md border border-white/10 p-4 hover:border-white/20 hover:shadow-lg hover:shadow-aqua/10 transition-all">
      <div className="text-white font-medium mb-2">Progress</div>
      <div className="h-2 w-full bg-white/10 rounded overflow-hidden">
        <div
          className="h-2 rounded bg-linear-to-r from-aqua to-blue transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-white/70 text-sm mt-1">{progress}%</div>
    </div>
  );
};

export default ProgressCard;
