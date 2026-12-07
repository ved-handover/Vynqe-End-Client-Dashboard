import { useState, useMemo, useCallback } from 'react';
import { allDecisions } from '@/data/decisions.js';
import { DECISIONS_PER_PAGE } from '@/constants/tokens.js';

const INITIAL_FILTERS = { search: '', type: '', status: '', dateFrom: '' };

export function useDecisions() {
  const [filters, setFilters]     = useState(INITIAL_FILTERS);
  const [currentPage, setPage]    = useState(1);
  const [sortCol, setSortCol]     = useState('id');
  const [sortDir, setSortDir]     = useState(1);

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  const handleSort = useCallback((col) => {
    setSortDir(prev => col === sortCol ? prev * -1 : 1);
    setSortCol(col);
  }, [sortCol]);

  const filtered = useMemo(() => {
    let result = allDecisions.filter(d => {
      const q = filters.search.toLowerCase();
      const matchSearch = !q ||
        d.id.toLowerCase().includes(q) ||
        d.type.toLowerCase().includes(q) ||
        d.segment.toLowerCase().includes(q);
      const matchType   = !filters.type   || d.type   === filters.type;
      const matchStatus = !filters.status || d.status === filters.status;
      return matchSearch && matchType && matchStatus;
    });
    result = [...result].sort((a, b) => {
      if (a[sortCol] < b[sortCol]) return -sortDir;
      if (a[sortCol] > b[sortCol]) return  sortDir;
      return 0;
    });
    return result;
  }, [filters, sortCol, sortDir]);

  const totalPages = Math.ceil(filtered.length / DECISIONS_PER_PAGE);
  const pageStart  = (currentPage - 1) * DECISIONS_PER_PAGE;
  const pageData   = filtered.slice(pageStart, pageStart + DECISIONS_PER_PAGE);

  const goToPage = useCallback((p) => {
    setPage(pg => {
      const next = typeof p === 'function' ? p(pg) : p;
      if (next < 1 || next > Math.ceil(filtered.length / DECISIONS_PER_PAGE)) return pg;
      return next;
    });
  }, [filtered.length]);

  return {
    filters, updateFilter, clearFilters,
    sortCol, sortDir, handleSort,
    filtered, pageData, currentPage, totalPages, goToPage,
    totalCount: filtered.length,
    pageStart,
  };
}
