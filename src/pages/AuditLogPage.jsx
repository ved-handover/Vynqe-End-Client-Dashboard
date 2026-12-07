import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader.jsx';
import { Card, CardBody } from '@/components/ui/Card.jsx';
import Button from '@/components/ui/Button.jsx';
import SelectInput from '@/components/ui/SelectInput.jsx';
import Timeline from '@/components/ui/Timeline.jsx';
import EmptyState from '@/components/ui/EmptyState.jsx';
import { useAuditFilter } from '@/hooks/useAuditFilter.js';
import { useAppStore } from '@/context/appStore.js';

export default function AuditLogPage() {
  const { typeFilter, setTypeFilter, actorFilter, setActorFilter, filtered } = useAuditFilter();
  const showToast = useAppStore(s => s.showToast);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <PageHeader
        title="Audit Log"
        subtitle="Chronological operational event trail"
        actions={
          <div className="flex gap-2.5 flex-wrap items-center">
            <SelectInput value={typeFilter} onChange={setTypeFilter}>
              <option value="">All Events</option>
              <option>Policy Change</option>
              <option>Rule Update</option>
              <option>Flow Validation</option>
              <option>System Change</option>
            </SelectInput>
            <SelectInput value={actorFilter} onChange={setActorFilter}>
              <option value="">All Actors</option>
              <option>Admin</option>
              <option>System</option>
              <option>Deploy</option>
            </SelectInput>
            <Button variant="primary" size="sm" onClick={() => showToast('Preparing audit log export…')}>
              <Download size={16} className="mr-1" /> Export Log
            </Button>
          </div>
        }
      />

      <Card>
        <CardBody>
          {filtered.length === 0 ? (
            <EmptyState icon="fileText" text="No audit events match the current filters." />
          ) : (
            <Timeline events={filtered} />
          )}
        </CardBody>
      </Card>
    </motion.div>
  );
}
