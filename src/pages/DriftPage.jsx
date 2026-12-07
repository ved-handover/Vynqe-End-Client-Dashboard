import React, { memo } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/layout/PageHeader.jsx';
import KpiCard from '@/components/ui/KpiCard.jsx';
import { Card, CardHeader, CardBody, CardTitle } from '@/components/ui/Card.jsx';
import Badge from '@/components/ui/Badge.jsx';
import ProgressBar from '@/components/ui/ProgressBar.jsx';
import StabilityLineChart from '@/components/charts/StabilityLineChart.jsx';
import DriftMiniChart from '@/components/charts/DriftMiniChart.jsx';
import { timelineData, products, segmentVariances } from '@/data/mockData.js';
import { cn, deltaColorClass, progressFillClass, statusToBadgeVariant } from '@/utils/helpers.js';

// Approval drift data (derived from timelineData for Recharts)
const approvalDriftData = timelineData.map(d => ({ t: d.t, rate: Math.round((d.approved / (d.approved + d.rejected + d.escalated)) * 100) }));
const rejectionDriftData = timelineData.map(d => ({ t: d.t, rate: Math.round((d.rejected / (d.approved + d.rejected + d.escalated)) * 100) }));

const SegmentVarianceRow = memo(function SegmentVarianceRow({ seg }) {
  const deltaPositive = seg.delta.startsWith('+');
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[rgba(0,0,0,0.08)] last:border-0">
      <span className="text-[13px] text-gray-800 w-[180px] flex-shrink-0">{seg.name}</span>
      <div className="flex-1">
        <ProgressBar value={seg.stability} />
      </div>
      <span className="text-[12.5px] font-medium text-gray-800 w-10 text-right">{seg.stability}%</span>
      <span className={cn('text-[12px] w-14 text-right flex-shrink-0', deltaPositive ? 'text-brand-green' : 'text-brand-red')}>
        {seg.delta}
      </span>
    </div>
  );
});

const ProductStabilityRow = memo(function ProductStabilityRow({ product, rank }) {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800">{rank}</td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)]">
        <span className="font-mono text-[12px] text-gray-800">{product.id}</span>
      </td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800">{product.name}</td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-2">
          <div className="w-20">
            <ProgressBar value={product.stability} />
          </div>
          <span className="text-[12.5px] font-medium text-gray-800">{product.stability}%</span>
        </div>
      </td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)]">
        <Badge variant={statusToBadgeVariant(product.status)}>{product.status}</Badge>
      </td>
      <td className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] text-gray-800">{product.flows}</td>
    </tr>
  );
});

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.28 } } };

export default function DriftPage() {
  const sortedProducts = [...products].sort((a, b) => b.stability - a.stability);

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <PageHeader title="Drift & Stability" subtitle="Stability monitoring and drift analysis across products and segments" />

      {/* KPI row */}
      <motion.div variants={item} className="grid grid-cols-3 md:grid-cols-1 gap-4 mb-5">
        <KpiCard label="Overall Stability"  value="92%" valueClass="text-brand-green" trend="↑ 3.1%" trendDir="up" meta="vs. baseline" />
        <KpiCard label="Products Drifting"  value="2"   valueClass="text-brand-orange" sub="ms-2, ec-5 — monitoring" />
        <KpiCard label="Products at Alert"  value="1"   valueClass="text-brand-red"    sub="ec-3 — requires review" />
      </motion.div>

      {/* Stability trend chart */}
      <motion.div variants={item}>
        <Card className="mb-5">
          <CardHeader>
            <div>
              <CardTitle>Stability Trend — 8 Week View</CardTitle>
              <div className="text-[12px] text-gray-500 mt-0.5">Aggregate stability score across all monitored products</div>
            </div>
          </CardHeader>
          <CardBody>
            <StabilityLineChart data={timelineData} height={160} />
          </CardBody>
        </Card>
      </motion.div>

      {/* Three-column analysis cards */}
      <motion.div variants={item} className="grid grid-cols-3 md:grid-cols-1 gap-4 mb-5">
        {/* Segment variance */}
        <Card>
          <CardHeader><CardTitle>Segment Variance</CardTitle></CardHeader>
          <CardBody className="pt-0">
            {segmentVariances.map(seg => (
              <SegmentVarianceRow key={seg.name} seg={seg} />
            ))}
          </CardBody>
        </Card>

        {/* Approval drift */}
        <Card>
          <CardHeader><CardTitle>Approval Drift</CardTitle></CardHeader>
          <CardBody>
            <DriftMiniChart data={approvalDriftData} dataKey="rate" color="#0D652D" height={80} />
            <p className="text-[12px] text-gray-500 mt-2">
              Approval rate trending <span className="text-brand-green font-medium">+4.2%</span> above 28-day baseline. Pattern is within acceptable variance.
            </p>
          </CardBody>
        </Card>

        {/* Rejection drift */}
        <Card>
          <CardHeader><CardTitle>Rejection Drift</CardTitle></CardHeader>
          <CardBody>
            <DriftMiniChart data={rejectionDriftData} dataKey="rate" color="#E37400" height={80} />
            <p className="text-[12px] text-gray-500 mt-2">
              Rejection rate <span className="text-brand-orange font-medium">+8.1%</span> increase detected. ec-3 is primary driver — flagged for review.
            </p>
          </CardBody>
        </Card>
      </motion.div>

      {/* Product stability rankings */}
      <motion.div variants={item}>
        <Card>
          <CardHeader><CardTitle>Product Stability Rankings</CardTitle></CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr>
                  {['Rank', 'Product ID', 'Product Name', 'Stability', 'Status', 'Active Flows'].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-[11.5px] font-semibold text-gray-500 uppercase tracking-[0.05em] bg-gray-50 border-b border-[rgba(0,0,0,0.08)] whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((p, i) => (
                  <ProductStabilityRow key={p.id} product={p} rank={i + 1} />
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
