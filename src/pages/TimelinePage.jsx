import React, { useState, memo } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/layout/PageHeader.jsx';
import { Card, CardHeader, CardBody, CardTitle, CardSubtitle } from '@/components/ui/Card.jsx';
import KpiCard from '@/components/ui/KpiCard.jsx';
import StatusChip from '@/components/ui/StatusChip.jsx';
import DecisionBarChart from '@/components/charts/DecisionBarChart.jsx';
import { Tabs } from '@/components/ui/Tabs.jsx';
import { timelineData } from '@/data/mockData.js';

const PERIOD_TABS = [
  { id: 'weekly',    label: 'Weekly'    },
  { id: 'monthly',   label: 'Monthly'   },
  { id: 'quarterly', label: 'Quarterly' },
];

const TimelineDetailTable = memo(function TimelineDetailTable({ data }) {
  const getFlowStatus = (stability) => {
    if (stability > 92) return 'verified';
    if (stability > 87) return 'incomplete';
    return 'interrupted';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr>
            {['Period', 'Approved', 'Exited', 'Escalated', 'Stability', 'Flow Status'].map(h => (
              <th key={h} className="px-4 py-2.5 text-left text-[11.5px] font-semibold text-gray-500 uppercase tracking-[0.05em] bg-gray-50 border-b border-[rgba(0,0,0,0.08)] whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((d) => {
            const st = getFlowStatus(d.stability);
            return (
              <tr key={d.t} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] font-mono text-[12px] text-gray-800">{d.t}</td>
                <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800">{d.approved}</td>
                <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800">{d.rejected}</td>
                <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800">{d.escalated}</td>
                <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800">{d.stability}%</td>
                <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)]">
                  <StatusChip variant={st} label={st.charAt(0).toUpperCase() + st.slice(1)} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});

export default function TimelinePage() {
  const [activePeriod, setActivePeriod] = useState('weekly');

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <PageHeader
        title="Decision Timeline"
        subtitle="Longitudinal decision state flow — 8 period weekly view"
        actions={<Tabs tabs={PERIOD_TABS} defaultTab="weekly" onChange={setActivePeriod} />}
      />

      {/* Main chart */}
      <Card className="mb-5">
        <CardHeader>
          <div>
            <CardTitle>Decision Volume — Weekly Breakdown</CardTitle>
            <CardSubtitle>Approved, exited, and escalated decisions per period</CardSubtitle>
          </div>
          <div className="flex gap-4 flex-wrap">
            {[['bg-brand-green','Approved'],['bg-gray-800','Exited'],['bg-gray-400','Escalated']].map(([c, l]) => (
              <span key={l} className="flex items-center gap-1.5 text-[12px] text-gray-500">
                <span className={`w-2 h-2 rounded-sm ${c} inline-block`} />
                {l}
              </span>
            ))}
          </div>
        </CardHeader>
        <CardBody>
          <DecisionBarChart data={timelineData} height={220} />
        </CardBody>
      </Card>

      {/* KPI trio */}
      <div className="grid grid-cols-3 md:grid-cols-1 gap-4 mb-5">
        <KpiCard label="Peak Volume Week" value="W8" sub="433 approved decisions" />
        <KpiCard label="Avg. Weekly Decisions" value="382" sub="+8% vs. prior 8-week block" />
        <KpiCard label="Escalation Rate" value="5.1%" sub="Trending down ↓" />
      </div>

      {/* Detail table */}
      <Card>
        <CardHeader>
          <CardTitle>Period Validation Status</CardTitle>
        </CardHeader>
        <TimelineDetailTable data={timelineData} />
      </Card>
    </motion.div>
  );
}
