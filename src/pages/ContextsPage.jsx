import React, { useState, useMemo, memo } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader.jsx';
import { Card } from '@/components/ui/Card.jsx';
import Badge from '@/components/ui/Badge.jsx';
import EmptyState from '@/components/ui/EmptyState.jsx';
import { contexts } from '@/data/contexts.js';
import { cn, statusToBadgeVariant } from '@/utils/helpers.js';

const ContextListItem = memo(function ContextListItem({ ctx, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'px-4 py-3.5 cursor-pointer rounded-btn border transition-all duration-150',
        selected
          ? 'bg-brand-blue-light border-[rgba(23,78,166,0.2)]'
          : 'border-transparent hover:bg-surface-bg hover:border-[rgba(0,0,0,0.08)]'
      )}
    >
      <div className="font-mono text-[11px] text-gray-400 mb-0.5">{ctx.id} · {ctx.product}</div>
      <div className="text-[13px] font-medium text-gray-800 mb-1">{ctx.name}</div>
      <div className="flex items-center gap-2 text-[12px] text-gray-500">
        <Badge variant={statusToBadgeVariant(ctx.status)}>{ctx.status}</Badge>
        <span>· Stability: {ctx.stability}%</span>
      </div>
    </div>
  );
});

const DataRow = memo(function DataRow({ label, value, mono }) {
  return (
    <div className="flex items-start gap-3 py-2 border-b border-[rgba(0,0,0,0.08)] last:border-0">
      <span className="text-[12.5px] text-gray-500 w-36 flex-shrink-0">{label}</span>
      <span className={`text-[12.5px] text-gray-800 flex-1 ${mono ? 'font-mono text-[12px]' : ''}`}>{value}</span>
    </div>
  );
});

const Inspector = memo(function Inspector({ ctx }) {
  if (!ctx) {
    return (
      <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-card flex-1">
        <div className="p-5 border-b border-[rgba(0,0,0,0.08)]">
          <div className="text-[14px] font-semibold text-gray-800">Select a context</div>
          <div className="text-[12px] text-gray-500 mt-1">Choose a context from the list to inspect</div>
        </div>
        <EmptyState icon="⊟" text="No context selected" />
      </div>
    );
  }

  const badgeVariant = statusToBadgeVariant(ctx.status);
  const stabVariant = ctx.stability >= 90 ? 'stable' : ctx.stability >= 83 ? 'drift' : 'alert';

  return (
    <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-card flex-1">
      <div className="p-5 border-b border-[rgba(0,0,0,0.08)]">
        <div className="text-[14px] font-semibold text-gray-800">{ctx.name}</div>
        <div className="text-[12px] text-gray-500 mt-1">{ctx.id} · Product: {ctx.product} · Last sync: {ctx.lastSync}</div>
      </div>
      <div className="p-5 space-y-6">
        {/* Input fields */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">Input Data Fields</div>
          <div className="flex flex-wrap gap-1.5">
            {ctx.inputFields.map(f => (
              <span key={f} className="bg-gray-100 text-gray-500 text-[11.5px] font-medium px-2 py-0.5 rounded font-mono">{f}</span>
            ))}
          </div>
        </div>

        {/* System conditions */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">System Conditions</div>
          {Object.entries(ctx.systemConditions).map(([k, v]) => (
            <DataRow key={k} label={k.replace(/_/g, ' ')} value={String(v)} mono />
          ))}
        </div>

        {/* Explanation */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">Explanation</div>
          <p className="text-[13px] text-gray-500 leading-[1.6]">{ctx.explanation}</p>
        </div>

        {/* Flow reference */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">Flow Reference</div>
          <DataRow label="Flow ID" value={ctx.flowRef} mono />
          <div className="flex items-start gap-3 py-2 border-b border-[rgba(0,0,0,0.08)]">
            <span className="text-[12.5px] text-gray-500 w-36 flex-shrink-0">Stability Score</span>
            <Badge variant={stabVariant}>{ctx.stability}%</Badge>
          </div>
          <div className="flex items-start gap-3 py-2">
            <span className="text-[12.5px] text-gray-500 w-36 flex-shrink-0">Status</span>
            <Badge variant={badgeVariant}>{ctx.status}</Badge>
          </div>
        </div>
      </div>
    </div>
  );
});

export default function ContextsPage() {
  const [selected, setSelected]   = useState(null);
  const [searchQuery, setSearch]  = useState('');

  const filtered = useMemo(() =>
    contexts.filter(c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    [searchQuery]
  );

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <PageHeader title="Contexts" subtitle="Context inspection and flow references" />

      <div className="grid grid-cols-[340px_1fr] lg:grid-cols-1 gap-5">
        {/* Left: list */}
        <div className="flex flex-col">
          <Card className="overflow-hidden">
            {/* Search toolbar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(0,0,0,0.08)]">
              <Search size={13} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search contexts…"
                value={searchQuery}
                onChange={e => setSearch(e.target.value)}
                className="border-none bg-transparent outline-none text-[13px] text-gray-800 font-sans flex-1 placeholder:text-gray-400"
              />
            </div>
            <div className="overflow-y-auto max-h-[65vh] p-2 flex flex-col gap-0.5">
              {filtered.map((ctx, i) => (
                <ContextListItem
                  key={ctx.id}
                  ctx={ctx}
                  selected={selected?.id === ctx.id}
                  onClick={() => setSelected(ctx)}
                />
              ))}
              {filtered.length === 0 && <EmptyState icon="⊟" text="No matching contexts" />}
            </div>
          </Card>
        </div>

        {/* Right: inspector */}
        <Inspector ctx={selected} />
      </div>
    </motion.div>
  );
}
