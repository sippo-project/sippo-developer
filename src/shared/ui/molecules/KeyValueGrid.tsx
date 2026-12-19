import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

export interface KeyValueItem {
  label: string;
  value: ReactNode;
}

export type KeyValueVariant = 'inline' | 'grid' | 'bordered';

const containerClass: Record<KeyValueVariant, string> = {
  inline:
    'mb-[18px] flex flex-wrap gap-[18px] rounded-[9px] bg-surface-soft p-4 md:gap-[35px]',
  grid: 'grid grid-cols-2 gap-3 rounded-[9px] bg-surface-soft p-4 lg:grid-cols-4',
  bordered: 'my-4 grid grid-cols-2 gap-3 md:grid-cols-4',
};

const itemClass: Record<KeyValueVariant, string> = {
  inline: '',
  grid: '',
  bordered: 'rounded-lg border border-line-doc-soft bg-surface-doc p-2.5',
};

const labelClass: Record<KeyValueVariant, string> = {
  inline: 'mb-[5px] text-tiny text-table-head',
  grid: 'mb-1.5 text-tiny text-table-head',
  bordered: 'mb-[5px] text-caption text-doc-text',
};

interface KeyValueGridProps {
  items: readonly KeyValueItem[];
  variant?: KeyValueVariant;
  className?: string;
}

/** Ringkasan label/nilai (.ticket-summary, .period-settings, .document-meta). */
export function KeyValueGrid({
  items,
  variant = 'inline',
  className,
}: KeyValueGridProps) {
  return (
    <dl className={cn(containerClass[variant], className)}>
      {items.map((item) => (
        <div key={item.label} className={itemClass[variant]}>
          <dt className={cn('block', labelClass[variant])}>{item.label}</dt>
          {/* Prototype: <b> inline di dalam div 14px, jadi tinggi baris ikut 14px. */}
          <dd className={variant === 'bordered' ? 'text-xs font-bold' : ''}>
            {variant === 'bordered' ? (
              item.value
            ) : (
              <b className='text-xs'>{item.value}</b>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
