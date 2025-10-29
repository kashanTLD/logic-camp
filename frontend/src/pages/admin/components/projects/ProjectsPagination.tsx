import React from 'react';

interface ProjectsPaginationProps {
  page: number;
  pages: number;
  onPrev: () => void;
  onNext: () => void;
}

const ProjectsPagination: React.FC<ProjectsPaginationProps> = ({ page, pages, onPrev, onNext }) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-grey/50 text-white/70">
      <button
        onClick={onPrev}
        disabled={page <= 1}
        className="px-3 py-1.5 rounded-md border border-white/20 disabled:opacity-40 hover:border-white/40 transition-colors"
      >
        Previous
      </button>
      <div className="text-sm">Page {page} of {Math.max(pages, 1)}</div>
      <button
        onClick={onNext}
        disabled={page >= pages}
        className="px-3 py-1.5 rounded-md border border-white/20 disabled:opacity-40 hover:border-white/40 transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default ProjectsPagination;
