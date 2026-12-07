import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Settings } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader.jsx';
import { Card } from '@/components/ui/Card.jsx';
import Badge from '@/components/ui/Badge.jsx';
import Button from '@/components/ui/Button.jsx';
import { integrations } from '@/data/mockData.js';
import { useAppStore } from '@/context/appStore.js';
import { cn } from '@/utils/helpers.js';
import { getIcon } from '@/utils/iconMap.js';

const HEALTH_DOT = {
  green:  'bg-brand-green',
  orange: 'bg-brand-orange',
  red:    'bg-brand-red',
};

const IntegrationCard = memo(function IntegrationCard({ integration: int }) {
  const showToast = useAppStore(s => s.showToast);
  const IconComponent = getIcon(int.icon);

  return (
    <Card>
      <div className="p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3.5">
          <div className="w-10 h-10 rounded-[10px] bg-gray-100 flex items-center justify-center text-[20px] flex-shrink-0">
            {IconComponent && <IconComponent size={20} className="text-gray-600" />}
          </div>
          <div>
            <div className="text-[14px] font-medium text-gray-800">{int.name}</div>
            <div className="text-[12px] text-gray-500">{int.type}</div>
          </div>
        </div>

        {/* Health */}
        <div className="flex items-center gap-2 mb-2">
          <span className={cn('w-2 h-2 rounded-full flex-shrink-0', HEALTH_DOT[int.status] ?? 'bg-gray-400')} />
          <span className="text-[12.5px] text-gray-500">{int.health}</span>
          <Badge variant={int.health === 'Healthy' ? 'stable' : 'drift'} className="ml-auto">{int.sync}</Badge>
        </div>

        <div className="text-[12px] text-gray-400 mb-3">Last sync: {int.lastSync}</div>

        {/* Actions */}
        <div className="flex gap-1.5">
          <Button
            variant="secondary"
            size="sm"
            className="flex-1"
            onClick={() => showToast(`Testing ${int.name} connection…`)}
          >
            Test Connection
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => showToast(`Opening ${int.name} config…`)}
          >
            <Settings size={16} />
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

export default function IntegrationsPage() {
  const showToast = useAppStore(s => s.showToast);
  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <PageHeader
        title="Integrations"
        subtitle="Connected systems and data source health"
        actions={
          <Button variant="primary" onClick={() => showToast('Integration catalog opening…')}>
            + Add Integration
          </Button>
        }
      />
      <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-4">
        {integrations.map((int, i) => (
          <motion.div key={i} variants={item}>
            <IntegrationCard integration={int} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
