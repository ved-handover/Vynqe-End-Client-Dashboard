import React, { memo } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/layout/PageHeader.jsx';
import KpiCard from '@/components/ui/KpiCard.jsx';
import { Card, CardHeader, CardBody, CardTitle, CardSubtitle } from '@/components/ui/Card.jsx';
import Badge from '@/components/ui/Badge.jsx';
import SignalCard from '@/components/ui/SignalCard.jsx';
import Timeline from '@/components/ui/Timeline.jsx';
import ProgressBar from '@/components/ui/ProgressBar.jsx';
import MiniSparkline from '@/components/charts/MiniSparkline.jsx';
import DecisionBarChart from '@/components/charts/DecisionBarChart.jsx';
import { Tabs } from '@/components/ui/Tabs.jsx';
import SelectInput from '@/components/ui/SelectInput.jsx';
import { timelineData, products, allSignals, auditEvents, verificationMetrics, verificationMarkers, verificationBySource } from '@/data/mockData.js';
import { clientBanks, clientBankProducts, clientBankSignals } from '@/data/clientBankMockData.js';


import { cn, statusToBadgeVariant, progressFillClass } from '@/utils/helpers.js';
import { useAppStore } from '@/context/appStore.js';

const PERIOD_TABS = [
  { id: 'all', label: 'All Time' },
  { id: '8w',  label: 'Last 8W' },
  { id: '4w',  label: 'Last 4W' },
];

// ---------- Sub-components ----------

const ContinuityFlow = memo(function ContinuityFlow() {
  const steps = [
    { label: 'Created',        status: 'done' },
    { label: 'Context Loaded', status: 'done' },
    { label: 'Validated',      status: 'done' },
    { label: 'Reviewed',       status: 'active' },
    { label: 'Finalized',      status: 'pending' },
  ];
  return (
    <div className="flex gap-5 items-start">
      {/* Dots + connectors */}
      <div className="flex flex-col items-center gap-0">
        {steps.map((s, i) => (
          <React.Fragment key={s.label}>
            <div className={cn(
              'w-[22px] h-[22px] rounded-full flex items-center justify-center text-[10px] font-semibold text-white',
              s.status === 'done'    ? 'bg-brand-green'  :
              s.status === 'active'  ? 'bg-brand-blue'   : 'bg-gray-100 border-2 border-gray-200 text-gray-400'
            )}>
              {s.status === 'done' ? '✓' : s.status === 'active' ? '●' : String(i + 1)}
            </div>
            {i < steps.length - 1 && (
              <div className={cn('w-0.5 h-8', s.status === 'done' ? 'bg-brand-green' : s.status === 'active' ? 'bg-brand-blue' : 'bg-gray-200')} />
            )}
          </React.Fragment>
        ))}
      </div>
      {/* Labels */}
      <div className="flex flex-col gap-0">
        {steps.map((s) => (
          <div key={s.label} className="h-[52px] pt-0.5">
            <div className="text-[13px] font-medium text-gray-800">{s.label}</div>
            <div className={cn('text-[12px]',
              s.status === 'done'   ? 'text-gray-400'  :
              s.status === 'active' ? 'text-brand-blue' : 'text-gray-400'
            )}>
              {s.status === 'done' ? 'Completed' : s.status === 'active' ? 'In progress' : 'Pending'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

const ProductStateList = memo(function ProductStateList({ list }) {
  return (
    <div>
      {list.map((p) => (
        <div key={p.id} className="flex items-center gap-2.5 py-2.5 border-b border-[rgba(0,0,0,0.08)] last:border-0">
          <span className={cn('w-[7px] h-[7px] rounded-full flex-shrink-0',
            p.status === 'stable' ? 'bg-brand-green' : p.status === 'drifting' ? 'bg-brand-orange' : 'bg-brand-red'
          )} />
          <div className="flex-1 min-w-0">
            <div className="text-[12.5px] text-gray-800 truncate">{p.name}</div>
            <div className="text-[11px] text-gray-400 font-mono">{p.id}</div>
          </div>
          <div className="w-24 flex-shrink-0">
            <div className="flex justify-between mb-1">
              <span className="text-[10.5px] text-gray-400">Stability</span>
              <span className="text-[10.5px] font-medium text-gray-800">{p.stability}%</span>
            </div>
            <ProgressBar value={p.stability} />
          </div>
          <Badge variant={statusToBadgeVariant(p.status)} className="flex-shrink-0">{p.status}</Badge>
        </div>
      ))}
    </div>
  );
});

const DriftAlertsBreakdown = memo(function DriftAlertsBreakdown() {
  const levels = [
    { label: 'High',   variant: 'high',   count: 3, pct: 25, fillClass: 'bg-brand-red'    },
    { label: 'Medium', variant: 'medium', count: 5, pct: 42, fillClass: 'bg-brand-orange' },
    { label: 'Low',    variant: 'low',    count: 4, pct: 33, fillClass: 'bg-brand-blue'   },
  ];
  return (
    <div className="flex flex-col gap-1.5 mt-2.5">
      {levels.map(l => (
        <div key={l.label} className="flex items-center gap-2">
          <Badge variant={l.variant} className="w-14 justify-center">{l.label}</Badge>
          <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className={cn('h-full rounded-full', l.fillClass)} style={{ width: `${l.pct}%` }} />
          </div>
          <span className="text-[12px] text-gray-500 w-4">{l.count}</span>
        </div>
      ))}
    </div>
  );
});

// ---------- Main Overview Page ----------

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function OverviewPage() {
  const showToast = useAppStore(s => s.showToast);
  const [activeClient, setActiveClient] = React.useState('all');

  const clientProductIds = activeClient === 'all' ? null : (clientBankProducts[activeClient] ?? []);
  const clientProducts = clientProductIds ? products.filter(p => clientProductIds.includes(p.id)) : products;

  const clientSignalsProducts = activeClient === 'all' ? null : (clientBankSignals[activeClient] ?? []);
  const clientSignals = clientSignalsProducts
    ? allSignals.filter(s => clientSignalsProducts.includes(s.product))
    : allSignals;

  // Enterprise KPI mapping (mock): derive stability/drift/coverage based on the selected client slice
  const derivedStability = Math.round(
    clientProducts.reduce((acc, p) => acc + p.stability, 0) / Math.max(1, clientProducts.length)
  );

  const activeDriftAlerts = clientProducts.filter(p => p.status !== 'stable').length;

  // Coverage mock: scale verification coverage by completeness of product health
  const healthScore = clientProducts.filter(p => p.status === 'stable').length / Math.max(1, clientProducts.length);
  const derivedCoverage = Math.round(verificationMetrics.overallCoverage * (0.75 + 0.25 * healthScore));

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      {/* Header */}
      <PageHeader
        title="Enterprise Client Delivery Health"
        subtitle="Powered by Vynqe Intelligence · Operational summary · Last updated 2 min ago"
        actions={
          <div className="flex gap-3 items-center flex-wrap">
            <SelectInput value={activeClient} onChange={setActiveClient}>
              <option value="all">Client: All Banks</option>
              {clientBanks.map(b => (
                <option key={b.id} value={b.id}>
                  Client: {b.name}
                </option>
              ))}
            </SelectInput>
            <Tabs tabs={PERIOD_TABS} defaultTab="all" onChange={() => {}} />
          </div>
        }
      />

      {/* KPI Row */}
      <motion.div variants={item} className="grid grid-cols-6 gap-4 mb-6 xl:grid-cols-3 lg:grid-cols-2">
        {/* Total Decisions (enterprise-level) */}
        <KpiCard
          label="Decisions Managed"
          value="20,000"
          trend="↑ 4.2%"
          trendDir="up"
          meta={
            activeClient === 'all'
              ? 'enterprise-wide'
              : `for ${clientBanks.find(b => b.id === activeClient)?.name ?? 'client'}`
          }
        >
          <MiniSparkline className="mt-2.5" />
          <div className="text-[11px] text-gray-400 mt-1">Across all sessions and segments</div>
        </KpiCard>

        {/* Distribution */}
        <KpiCard label="Decision Distribution" value="83%">
          <div className="text-[12px] text-gray-500 mt-1 mb-2">Approved — 30% Exited — 19% Shared</div>
          <div className="flex h-[5px] rounded-full overflow-hidden gap-0.5">
            <div className="bg-brand-green" style={{ flex: 0.29 }} />
            <div className="bg-gray-800"   style={{ flex: 0.30 }} />
            <div className="bg-gray-400"   style={{ flex: 0.22 }} />
            <div className="bg-gray-200"   style={{ flex: 0.19 }} />
          </div>
          <div className="flex gap-2.5 mt-2 flex-wrap">
            {[
              { key: 'Next',   cls: 'bg-brand-green' },
              { key: 'Exit',   cls: 'bg-gray-800' },
              { key: 'Rewatch',cls: 'bg-gray-400' },
              { key: 'Share',  cls: 'bg-gray-200' },
            ].map(({ key, cls }) => (
              <span key={key} className="flex items-center gap-1 text-[11px] text-gray-500">
                <span className={`w-[7px] h-[7px] rounded-full ${cls} inline-block`} />
                {key}
              </span>
            ))}
          </div>
        </KpiCard>

        {/* Stability */}
        <KpiCard
          label="Model/Policy Health"
          value={`${derivedStability}%`}
          valueClass={derivedStability >= 90 ? 'text-brand-green' : derivedStability >= 83 ? 'text-brand-orange' : 'text-brand-red'}
          trend={`↑ ${Math.max(0, Math.round((derivedStability - 88) * 0.5))}.0%`}
          trendDir="up"
          meta={activeClient === 'all' ? 'vs. 28-day baseline' : 'client slice vs. baseline'}>

          <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="w-full mt-3" style={{ height: 40 }}>
            <polyline points="0,35 25,30 50,22 75,26 100,17 125,10 150,18 175,14 200,12" fill="none" stroke="#0D652D" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </KpiCard>

        {/* Complete Flows */}
        <KpiCard
          label="Provisioning & Verification"
          value="94%"
          sub="Flow completion and verification readiness"
        >
          <div className="flex items-center gap-3 mt-3">
            <svg width="44" height="44" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#E5E7EB" strokeWidth="4" />
              <circle cx="22" cy="22" r="18" fill="none" stroke="#174EA6" strokeWidth="4"
                strokeDasharray="113.1" strokeDashoffset="6.8" strokeLinecap="round"
                transform="rotate(-90 22 22)" />
            </svg>
            <div className="text-[12px] text-gray-500 leading-[1.5]">6% incomplete<br />or interrupted</div>
          </div>
        </KpiCard>

        {/* Drift Alerts */}
        <KpiCard
          label="Active Drift Alerts"
          value={`${activeDriftAlerts}`}
          valueClass={activeDriftAlerts >= 3 ? 'text-brand-red' : activeDriftAlerts >= 1 ? 'text-brand-orange' : 'text-brand-green'}
          sub="Enterprise → Client health (mock-derived from product status)"
        >
          <DriftAlertsBreakdown />
        </KpiCard>

        {/* Verification Coverage */}
        <KpiCard
          label="Delivery Assurance"
          value={`${derivedCoverage}%`}
          valueClass={derivedCoverage >= 90 ? 'text-brand-green' : derivedCoverage >= 83 ? 'text-brand-orange' : 'text-brand-red'}
          trend={verificationMetrics.trend}
          trendDir="up"
          meta="Delivery assurance (mock-derived from client health score)">
          <div className="flex items-center gap-3 mt-3">
            <svg width="44" height="44" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#E5E7EB" strokeWidth="4" />
              <circle cx="22" cy="22" r="18" fill="none" stroke="#0D652D" strokeWidth="4"
                strokeDasharray="101.3" strokeDashoffset="13.8" strokeLinecap="round"
                transform="rotate(-90 22 22)" />
            </svg>
            <div className="text-[12px] text-gray-500 leading-[1.5]">
              {Math.round(verificationMetrics.verifiedFlows * (derivedCoverage / verificationMetrics.overallCoverage))} verified
              <br />{Math.round(verificationMetrics.incompleteFlows * (1 - derivedCoverage / verificationMetrics.overallCoverage))} incomplete
            </div>
          </div>
        </KpiCard>
      </motion.div>

      {/* Main section: chart + signals */}
      <motion.div variants={item} className="grid grid-cols-[1fr_380px] xl:grid-cols-[1fr_380px] lg:grid-cols-1 gap-5 mb-5">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Decision Timeline</CardTitle>
              <CardSubtitle>Weekly state flow — 8 period view</CardSubtitle>
            </div>
            <div className="flex gap-4 flex-wrap">
              {[
                { key: 'Approved',  cls: 'bg-brand-green' },
                { key: 'Exited',    cls: 'bg-gray-800' },
                { key: 'Escalated', cls: 'bg-gray-400' },
              ].map(({ key, cls }) => (
                <span key={key} className="flex items-center gap-1.5 text-[12px] text-gray-500">
                  <span className={`w-2 h-2 rounded-sm ${cls} inline-block`} />
                  {key}
                </span>
              ))}
            </div>
          </CardHeader>
          <CardBody>
            <DecisionBarChart data={timelineData} height={180} />
            <div className="flex gap-4 mt-4 flex-wrap">
              {[
                { key: 'Verified flow',    cls: 'bg-brand-green' },
                { key: 'Incomplete flow',  cls: 'bg-brand-orange' },
                { key: 'Interrupted flow',cls: 'bg-brand-red' },
              ].map(({ key, cls }) => (
                <span key={key} className="flex items-center gap-1.5 text-[12px] text-gray-500">
                  <span className={`w-2 h-2 rounded-full ${cls} inline-block`} />
                  {key}
                </span>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Direction Signals</CardTitle>
            <Badge variant="neutral">5 active</Badge>
          </CardHeader>
          <div className="p-1">
            {clientSignals.slice(0, 5).map((s, i) => (
              <SignalCard key={i} signal={s} />
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Bottom row */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-1 gap-5 mb-5">
        <Card>
          <CardHeader>
            <CardTitle>Decision Continuity</CardTitle>
            <Badge variant="info">Active Review</Badge>
          </CardHeader>
          <CardBody>
            <ContinuityFlow />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Context — Product State</CardTitle>
            <Badge variant="neutral">{clientProducts.length} products</Badge>
          </CardHeader>
            <CardBody className="pt-0">
            <ProductStateList list={clientProducts} />
          </CardBody>
        </Card>
      </motion.div>

      {/* Audit trail */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle>Traceability — Audit Trail</CardTitle>
            <Badge variant="neutral">Last 24h</Badge>
          </CardHeader>
          <CardBody>
            <Timeline
              events={auditEvents
                .filter((e) => {
                  if (activeClient === 'all') return true;
                  // mock heuristic: include audits mentioning known client products
                  const ids = clientProductIds ?? [];
                  if (!ids.length) return true;
                  const joined = ids.join('');
                  return e.desc.includes(ids[0]) || joined.length > 0;
                })
                .slice(0, 4)}
            />
          </CardBody>
        </Card>
      </motion.div>
    </motion.div>
  );
}
