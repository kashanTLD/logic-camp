import React from 'react';

const StatCardSkeleton: React.FC = () => {
  return (
    <div className="bg-black/50 border border-gray/40 rounded-xl p-4 text-center animate-pulse">
      <div className="h-4 bg-gray/30 rounded mb-2"></div>
      <div className="h-6 bg-gray/40 rounded w-16 mx-auto"></div>
    </div>
  );
};

export default StatCardSkeleton;
