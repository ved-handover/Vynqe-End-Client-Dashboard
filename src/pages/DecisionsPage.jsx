import React, { useState, memo } from 'react';
import { motion } from 'framer-motion';
import { Search, Download } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader.jsx';
import { Card } from '@/components/ui/Card.jsx';
import Button from '@/components/ui/Button.jsx';
import SelectInput from '@/components/ui/SelectInput.jsx';
import StatusChip from '@/components/ui/StatusChip.jsx';
import Pagination from '@/components/ui/Pagination.jsx';
import DecisionDrawer from '@/components/drawers/DecisionDrawer.jsx';
import { useDecisions } from '@/hooks/useDecisions.js';
import { useAppStore } from '@/context/appStore.js';
import { cn } from '@/utils/helpers.js';
import { DECISIONS_PER_PAGE } from '@/constants/tokens.js';

const DECISION_TYPES = ['Content Review', 'Access Request', 'Escalation', 'Policy Evaluation', 'Threshold Check'];
const STATUSES = ['Verified', 'Incomplete', 'Interrupted'];

const TableRow = memo(function TableRow({ decision, onView }) {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800 align-middle">
        <span className="font-mono text-[12px]">{decision.id}</span>
      </td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800 align-middle">{decision.type}</td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800 align-middle">
        <span className="font-mono text-[12px]">{decision.timestamp}</span>
      </td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800 align-middle">{decision.segment}</td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800 align-middle">{decision.outcome}</td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800 align-middle">
        <StatusChip variant={decision.status.toLowerCase()} label={decision.status} />
      </td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800 align-middle">
        <Button variant="secondary" size="sm" onClick={() => onView(decision)}>View →</Button>
      </td>
    </tr>
  );
});

const SortableTh = memo(function SortableTh({ col, label, sortCol, sortDir, onSort }) {
  const active = sortCol === col;
  return (
    <th
      onClick={() => onSort(col)}
      className={cn(
        'px-4 py-2.5 text-left text-[11.5px] font-semibold text-gray-500 uppercase tracking-[0.05em]',
        'bg-gray-50 border-b border-[rgba(0,0,0,0.08)] whitespace-nowrap sticky top-0 cursor-pointer',
        'hover:text-gray-800 transition-colors'
      )}
    >
      {label}
      <span className="ml-1 opacity-50">
        {active ? (sortDir === 1 ? '↑' : '↓') : '↕'}
      </span>
    </th>
  );
});

export default function DecisionsPage() {
  const {
    filters, updateFilter, clearFilters,
    sortCol, sortDir, handleSort,
    pageData, currentPage, totalPages, goToPage,
    totalCount, pageStart,
  } = useDecisions();

  const showToast = useAppStore(s => s.showToast);
  const [selectedDecision, setSelectedDecision] = useState(null);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <PageHeader
        title="Decisions"
        subtitle="All decision records — filterable and sortable"
      />

      <Card>
        {/* Toolbar */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-[rgba(0,0,0,0.08)] flex-wrap rounded-t-card">
          {/* Search */}
          <div className="flex items-center gap-2 bg-surface-bg border border-[rgba(0,0,0,0.08)] rounded-btn px-3 py-1.5 min-w-[220px]">
            <Search size={13} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search decisions…"
              value={filters.search}
              onChange={e => updateFilter('search', e.target.value)}
              className="border-none bg-transparent outline-none text-[13px] text-gray-800 font-sans flex-1 placeholder:text-gray-400"
            />
          </div>

          <SelectInput value={filters.type} onChange={v => updateFilter('type', v)}>
            <option value="">All Types</option>
            {DECISION_TYPES.map(t => <option key={t}>{t}</option>)}
          </SelectInput>

          <SelectInput value={filters.status} onChange={v => updateFilter('status', v)}>
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </SelectInput>

          <input
            type="date"
            value={filters.dateFrom}
            onChange={e => updateFilter('dateFrom', e.target.value)}
            className="px-2.5 py-1.5 border border-[rgba(0,0,0,0.08)] rounded-btn bg-surface-bg text-gray-700 text-[13px] font-sans outline-none focus:border-brand-blue"
          />

          <div className="flex-1" />
          <Button variant="secondary" size="sm" onClick={clearFilters}>Clear Filters</Button>
          <Button variant="primary"   size="sm" onClick={() => showToast('Preparing CSV export…')}><Download size={16} className="mr-1" /> Export CSV</Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                <SortableTh col="id"        label="Decision ID ↕" sortCol={sortCol} sortDir={sortDir} onSort={handleSort} />
                <SortableTh col="type"      label="Decision Type ↕" sortCol={sortCol} sortDir={sortDir} onSort={handleSort} />
                <SortableTh col="timestamp" label="Timestamp ↕"   sortCol={sortCol} sortDir={sortDir} onSort={handleSort} />
                <SortableTh col="segment"   label="Segment ↕"     sortCol={sortCol} sortDir={sortDir} onSort={handleSort} />
                <SortableTh col="outcome"   label="Outcome ↕"     sortCol={sortCol} sortDir={sortDir} onSort={handleSort} />
                <th className="px-4 py-2.5 text-left text-[11.5px] font-semibold text-gray-500 uppercase tracking-[0.05em] bg-gray-50 border-b border-[rgba(0,0,0,0.08)] whitespace-nowrap sticky top-0">
                  Verification Status
                </th>
                <th className="px-4 py-2.5 bg-gray-50 border-b border-[rgba(0,0,0,0.08)] sticky top-0" />
              </tr>
            </thead>
            <tbody>
              {pageData.map(d => (
                <TableRow key={d.id} decision={d} onView={setSelectedDecision} />
              ))}
              {pageData.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-gray-400 text-[13px]">
                    No decisions match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          totalCount={totalCount}
          pageStart={pageStart}
          pageSize={DECISIONS_PER_PAGE}
        />
      </Card>

      {/* Drawer */}
      <DecisionDrawer decision={selectedDecision} onClose={() => setSelectedDecision(null)} />
    </motion.div>
  );
}
