import { useState, useMemo } from 'react';
import { auditEvents } from '@/data/mockData.js';

export function useAuditFilter() {
  const [typeFilter,  setTypeFilter]  = useState('');
  const [actorFilter, setActorFilter] = useState('');

  const filtered = useMemo(() =>
    auditEvents.filter(e =>
      (!typeFilter  || e.type  === typeFilter) &&
      (!actorFilter || e.actor === actorFilter)
    ),
    [typeFilter, actorFilter]
  );

  return { typeFilter, setTypeFilter, actorFilter, setActorFilter, filtered };
}
