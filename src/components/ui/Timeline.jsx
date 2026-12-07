import React, { memo } from 'react';
import { cn } from '@/utils/helpers.js';
import { TIMELINE_DOT_VARIANTS, AUDIT_CAT_CLASS, AUDIT_CAT_ICON } from '@/utils/helpers.js';
import Badge from '@/components/ui/Badge.jsx';

export const TimelineDot = memo(function TimelineDot({ category, icon }) {
  const variant = AUDIT_CAT_CLASS[category] ?? 'system';
  return (
    <div
      className={cn(
        'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 text-[10px] font-semibold',
        TIMELINE_DOT_VARIANTS[variant]
      )}
    >
      {icon ?? AUDIT_CAT_ICON[category] ?? '·'}
    </div>
  );
});

export const TimelineItem = memo(function TimelineItem({ event }) {
  const { time, type, category, actor, desc } = event;
  return (
    <div className="flex gap-[18px] pb-5 relative">
      <TimelineDot category={category} />
      <div className="flex-1 pt-0.5">
        <div className="flex items-center gap-2.5 mb-1">
          <span className="text-[13px] font-medium text-gray-800">{type}</span>
          <Badge variant="neutral">{actor}</Badge>
          <span className="text-[11.5px] text-gray-400 ml-auto whitespace-nowrap">{time}</span>
        </div>
        <p className="text-[12.5px] text-gray-500 leading-[1.55]">{desc}</p>
      </div>
    </div>
  );
});

/**
 * Timeline — wraps items with a vertical line.
 */
const Timeline = memo(function Timeline({ events }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[11px] top-0 bottom-0 w-px bg-[rgba(0,0,0,0.08)]" />
      {events.map((event, i) => (
        <TimelineItem key={i} event={event} />
      ))}
    </div>
  );
});

export default Timeline;
