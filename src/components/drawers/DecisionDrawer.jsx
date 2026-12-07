import React, { memo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Badge from '@/components/ui/Badge.jsx';
import StatusChip from '@/components/ui/StatusChip.jsx';
import { TimelineDot } from '@/components/ui/Timeline.jsx';

const DataRow = memo(function DataRow({ label, value, mono }) {
  return (
    <div className="flex items-start gap-3 py-2 border-b border-[rgba(0,0,0,0.08)] last:border-0">
      <span className="text-[12.5px] text-gray-500 w-36 flex-shrink-0">{label}</span>
      <span className={`text-[12.5px] text-gray-800 flex-1 ${mono ? 'font-mono text-[12px]' : ''}`}>{value}</span>
    </div>
  );
});

const DecisionDrawer = memo(function DecisionDrawer({ decision, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const getFlowDotCategory = (status) => {
    if (status === 'Verified') return 'flow';
    if (status === 'Incomplete') return 'rule';
    return 'system';
  };

  return (
    <AnimatePresence>
      {decision && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/35 z-[100]"
            onClick={onClose}
          />

          {/* Drawer panel */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 w-[520px] h-full bg-white shadow-[-8px_0_32px_rgba(0,0,0,0.10)] z-[101] flex flex-col overflow-y-auto"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[rgba(0,0,0,0.08)] flex items-start justify-between gap-4 sticky top-0 bg-white z-10">
              <div>
                <div className="text-[15px] font-semibold text-gray-800 font-mono">{decision.id}</div>
                <div className="text-[12px] text-gray-500 mt-1">{decision.type} · {decision.segment}</div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-[30px] h-[30px] rounded-btn border border-[rgba(0,0,0,0.08)] flex items-center justify-center cursor-pointer text-gray-500 hover:bg-surface-bg flex-shrink-0 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 flex-1">
              {/* Summary */}
              <div className="mb-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">Decision Summary</div>
                <DataRow label="Decision ID"      value={decision.id}         mono />
                <DataRow label="Type"             value={decision.type}              />
                <DataRow label="Timestamp"        value={decision.timestamp}  mono />
                <DataRow label="Segment"          value={decision.segment}           />
                <DataRow label="Outcome"          value={decision.outcome}           />
                <DataRow label="Confidence Score" value={decision.confidence} mono />
                <DataRow label="Product"          value={decision.product}    mono />
                <div className="flex items-start gap-3 py-2">
                  <span className="text-[12.5px] text-gray-500 w-36 flex-shrink-0">Status</span>
                  <StatusChip variant={decision.status.toLowerCase()} label={decision.status} />
                </div>
              </div>

              {/* Flow snapshot */}
              <div className="mb-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">Flow Snapshot</div>
                <div className="text-[12.5px] text-gray-500 bg-surface-bg px-3 py-3 rounded-btn font-mono leading-[1.8]">
                  {decision.flow.split(' → ').map((step, i, arr) => (
                    <span key={i}>
                      <span className="text-gray-800">{step}</span>
                      {i < arr.length - 1 && <span className="text-gray-400"> → </span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* System conditions */}
              <div className="mb-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">System Conditions</div>
                <DataRow label="Model Version"        value="v2.2.0"                mono />
                <DataRow label="Confidence Threshold" value="0.78"                  mono />
                <DataRow label="Policy Version"       value="policy-2025-07-01"     mono />
              </div>

              {/* Timeline traceability */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-3">Timeline Traceability</div>
                <div className="relative">
                  <div className="absolute left-[11px] top-0 bottom-0 w-px bg-[rgba(0,0,0,0.08)]" />
                  {[
                    { category: 'flow',   label: 'Decision Created',  detail: decision.timestamp },
                    { category: 'policy', label: 'Context Loaded',    detail: `Segment: ${decision.segment} · Product: ${decision.product}` },
                    { category: getFlowDotCategory(decision.status), label: `Outcome: ${decision.outcome}`, detail: `Status: ${decision.status} · Confidence: ${decision.confidence}` },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 pb-4 relative">
                      <TimelineDot category={step.category} icon={String(i + 1)} />
                      <div className="flex-1 pt-0.5">
                        <div className="text-[13px] font-medium text-gray-800">{step.label}</div>
                        <div className="text-[12px] text-gray-500 mt-0.5">{step.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});

export default DecisionDrawer;
