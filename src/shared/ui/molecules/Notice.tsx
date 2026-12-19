import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

interface NoticeProps {
  children: ReactNode;
  className?: string;
}

/** Kotak keterangan abu (.notice-inline, .role-note). */
export function Notice({ children, className }: NoticeProps) {
  return (
    <p
      className={cn(
        'my-3.5 rounded-[10px] border border-line-notice bg-surface-notice px-3.5 py-3 text-[13px] leading-[1.55] text-notice-text',
        className
      )}
    >
      {children}
    </p>
  );
}
