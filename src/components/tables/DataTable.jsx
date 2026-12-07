import React, { memo } from 'react';
import { cn } from '@/utils/helpers.js';

/**
 * DataTable — reusable table primitive.
 * columns: Array<{ key, label, sortable, render, className }>
 * rows: Array<object>
 * onSort: (key) => void
 * sortCol, sortDir: for header indicators
 */
const DataTable = memo(function DataTable({ columns, rows, onSort, sortCol, sortDir, className }) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                onClick={col.sortable ? () => onSort?.(col.key) : undefined}
                className={cn(
                  'px-4 py-2.5 text-left text-[11.5px] font-semibold text-gray-500',
                  'uppercase tracking-[0.05em] bg-gray-50 border-b border-[rgba(0,0,0,0.08)]',
                  'whitespace-nowrap sticky top-0',
                  col.sortable && 'cursor-pointer hover:text-gray-800',
                  col.className
                )}
              >
                {col.label}
                {col.sortable && sortCol === col.key && (
                  <span className="ml-1 opacity-60">{sortDir === 1 ? '↑' : '↓'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50 transition-colors">
              {columns.map(col => (
                <td
                  key={col.key}
                  className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] last:border-b-0 text-gray-800 align-middle"
                >
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default DataTable;
