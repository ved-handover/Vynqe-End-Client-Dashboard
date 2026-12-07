import React, { memo } from 'react';
import { cn } from '@/utils/helpers.js';

const Pagination = memo(function Pagination({ currentPage, totalPages, onPageChange, totalCount, pageStart, pageSize }) {
  const pageEnd = Math.min(pageStart + pageSize, totalCount);

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
      pages.push({ type: 'page', value: i });
    } else if (Math.abs(i - currentPage) === 2) {
      pages.push({ type: 'ellipsis', value: i });
    }
  }

  return (
    <div className="flex items-center justify-between px-4 py-3.5 border-t border-[rgba(0,0,0,0.08)] text-[13px]">
      <div className="text-gray-500">
        Showing {pageStart + 1}–{pageEnd} of {totalCount} decisions
      </div>
      <div className="flex gap-1">
        <PageBtn onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>‹</PageBtn>
        {pages.map((p, i) =>
          p.type === 'ellipsis' ? (
            <PageBtn key={`e-${i}`} disabled>…</PageBtn>
          ) : (
            <PageBtn
              key={p.value}
              active={p.value === currentPage}
              onClick={() => onPageChange(p.value)}
            >
              {p.value}
            </PageBtn>
          )
        )}
        <PageBtn onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>›</PageBtn>
      </div>
    </div>
  );
});

function PageBtn({ children, active, disabled, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'min-w-[30px] h-[30px] rounded-btn flex items-center justify-center',
        'border text-[12.5px] transition-all cursor-pointer',
        active
          ? 'bg-brand-blue text-white border-brand-blue'
          : 'bg-white text-gray-500 border-[rgba(0,0,0,0.08)] hover:bg-surface-bg',
        disabled && 'opacity-40 cursor-not-allowed'
      )}
    >
      {children}
    </button>
  );
}

export default Pagination;
