import { cn } from '@/shared/lib/cn';
import type { LabelHTMLAttributes } from 'react';

export type LabelVariant = 'field' | 'login' | 'compact';

const variantClass: Record<LabelVariant, string> = {
  field: 'mb-[7px] text-caption font-bold text-field-label',
  login: 'mt-[17px] mb-[7px] text-left text-xs font-semibold',
  compact: 'text-tiny font-bold text-muted',
};

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  htmlFor: string;
  variant?: LabelVariant;
}

export function Label({ variant = 'field', className, ...props }: LabelProps) {
  return (
    <label
      className={cn('block', variantClass[variant], className)}
      {...props}
    />
  );
}
