import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

interface GridProps {
  children: ReactNode;
  className?: string;
}

/** Grid kartu statistik (.stats-grid / .stats-grid.compact). */
export function StatGrid({
  columns = 4,
  children,
  className,
}: GridProps & { columns?: 3 | 4 }) {
  return (
    <div
      className={cn(
        'mb-[18px] grid gap-[9px] md:gap-[15px]',
        columns === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-3',
        className
      )}
    >
      {children}
    </div>
  );
}

const splitClass = {
  content: 'md:grid-cols-[minmax(0,1.7fr)_minmax(270px,1fr)]',
  form: 'md:grid-cols-[minmax(0,1.8fr)_minmax(240px,0.8fr)]',
} as const;

/** Dua kolom utama + samping (.content-grid / .form-layout). */
export function SplitLayout({
  variant = 'content',
  children,
  className,
}: GridProps & { variant?: keyof typeof splitClass }) {
  return (
    <div
      className={cn('grid grid-cols-1 gap-4', splitClass[variant], className)}
    >
      {children}
    </div>
  );
}

/** Grid kartu menu (.admin-grid). */
export function CardGrid({ children, className }: GridProps) {
  return (
    <div
      className={cn(
        'mb-[17px] grid grid-cols-2 gap-3.5 lg:grid-cols-3',
        className
      )}
    >
      {children}
    </div>
  );
}
