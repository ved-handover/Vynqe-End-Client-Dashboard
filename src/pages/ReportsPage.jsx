import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Download, RotateCw } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader.jsx';
import { Card } from '@/components/ui/Card.jsx';
import Badge from '@/components/ui/Badge.jsx';
import Button from '@/components/ui/Button.jsx';
import { reports } from '@/data/mockData.js';
import { useAppStore } from '@/context/appStore.js';
import { getIcon } from '@/utils/iconMap.js';

const ReportCard = memo(function ReportCard({ report }) {
  const showToast = useAppStore(s => s.showToast);
  const IconComponent = getIcon(report.icon);

  return (
    <Card>
      <div className="p-5 flex items-start justify-between gap-4">
        <div className="w-[38px] h-[38px] rounded-btn bg-brand-blue-light flex items-center justify-center text-[17px] flex-shrink-0">
          {IconComponent && <IconComponent size={20} className="text-brand-blue" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[13.5px] font-medium text-gray-800 mb-1">{report.name}</div>
          <div className="text-[12px] text-gray-500">{report.desc}</div>
          <div className="flex items-center gap-2.5 mt-2.5">
            <Badge variant="neutral">{report.format}</Badge>
            <span className="text-[11.5px] text-gray-400">Last generated: {report.lastGen}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <Button
            variant="primary"
            size="sm"
            onClick={() => showToast(`Downloading ${report.format} report…`)}
          >
            <Download size={16} className="mr-1" /> Download
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => showToast('Regenerating report…')}
          >
            <RotateCw size={16} className="mr-1" /> Regenerate
          </Button>
        </div>
      </div>
    </Card>
  );
});

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.24 } } };

export default function ReportsPage() {
  const showToast = useAppStore(s => s.showToast);
  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <PageHeader
        title="Reports"
        subtitle="Downloadable operational reports and exports"
        actions={
          <Button variant="primary" onClick={() => showToast('Generating report…')}>
            + Generate Report
          </Button>
        }
      />
      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        {reports.map((r, i) => (
          <motion.div key={i} variants={item}>
            <ReportCard report={r} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
