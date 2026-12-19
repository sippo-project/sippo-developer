import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

export type PillVariant = 'period' | 'tag';
export type PillTone = 'blue' | 'purple';

const variantClass: Record<PillVariant, string> = {
  period: 'rounded-lg px-[13px] py-[9px] text-caption font-bold',
  tag: 'rounded-selector px-[9px] py-[5px] text-micro font-extrabold tracking-[0.7px]',
};

const toneClass: Record<PillTone, string> = {
  blue: 'bg-pill text-pill-content',
  purple: 'bg-tone-purple text-tone-purple-content',
};

interface PillProps {
  variant?: PillVariant;
  tone?: PillTone;
  children: ReactNode;
  className?: string;
}

export function Pill({
  variant = 'period',
  tone = 'blue',
  children,
  className,
}: PillProps) {
  return (
    <span
      className={cn(
        'inline-block leading-[normal] whitespace-nowrap',
        variantClass[variant],
        toneClass[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
