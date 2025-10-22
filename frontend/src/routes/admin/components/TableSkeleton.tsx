import React from 'react';

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({ rows = 5, columns = 8 }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-white/90 text-sm border-collapse">
        <thead>
          <tr className="border-b border-gray/40">
            {Array.from({ length: columns }).map((_, index) => (
              <th key={index} className="pb-3">
                <div className="h-4 bg-gray/30 rounded animate-pulse"></div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex} className="border-b border-gray/30">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex} className="py-3">
                  <div className="h-4 bg-gray/20 rounded animate-pulse"></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableSkeleton;
