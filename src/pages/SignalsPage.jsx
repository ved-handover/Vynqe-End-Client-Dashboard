import React, { useState, useMemo, memo } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/layout/PageHeader.jsx';
import SignalCard from '@/components/ui/SignalCard.jsx';
import EmptyState from '@/components/ui/EmptyState.jsx';
import { TabBtn } from '@/components/ui/Tabs.jsx';
import { allSignals } from '@/data/mockData.js';

const SIGNAL_TABS = [
  { id: 'all',         label: 'All'                 },
  { id: 'drift',       label: 'Drift'               },
  { id: 'missing',     label: 'Missing Info'        },
  { id: 'interrupted', label: 'Interrupted'         },
  { id: 'invalid',     label: 'Invalid Transitions' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.04 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export default function SignalsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = useMemo(() =>
    activeTab === 'all'
      ? allSignals
      : allSignals.filter(s => s.category === activeTab),
    [activeTab]
  );

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <PageHeader
        title="Signals"
        subtitle="Operational alerts and anomaly signals"
        actions={
          <div className="flex gap-0.5 bg-gray-100 rounded-btn p-[3px]">
            {SIGNAL_TABS.map(tab => (
              <TabBtn
                key={tab.id}
                active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </TabBtn>
            ))}
          </div>
        }
      />

      {filtered.length === 0 ? (
        <EmptyState icon="◈" text="No signals in this category" />
      ) : (
        <motion.div
          key={activeTab}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-1 gap-3.5"
        >
          {filtered.map((signal, i) => (
            <motion.div key={i} variants={item}>
              <SignalCard signal={signal} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
