import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

export type BadgeTone = 'waiting' | 'approved' | 'revision';

const toneClass: Record<BadgeTone, string> = {
  waiting: 'bg-status-waiting text-status-waiting-content',
  approved: 'bg-status-approved text-status-approved-content',
  revision: 'bg-status-revision text-status-revision-content',
};

interface BadgeProps {
  tone: BadgeTone;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'badge h-auto rounded-selector border-0 px-[9px] py-[5px] text-micro leading-[normal] font-bold whitespace-nowrap',
        toneClass[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
