import { cn } from '@/shared/lib/cn';
import { IconBox } from '../atoms';
import { cardSurfaceClass } from '../surface';
import type { IconTone } from '../atoms';
import type { ReactNode } from 'react';

export interface StatCardProps {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  tone?: IconTone;
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = 'blue',
}: StatCardProps) {
  return (
    <article
      className={cn(cardSurfaceClass, 'p-[13px] md:px-[18px] md:py-[17px]')}
    >
      {icon && (
        <IconBox tone={tone} className='mb-3'>
          {icon}
        </IconBox>
      )}
      <p className='mb-[7px] text-caption text-muted'>{label}</p>
      <strong className='block font-heading text-[21px] font-extrabold md:text-[25px]'>
        {value}
      </strong>
      {hint && (
        <small className='mt-1 block text-tiny text-subtle'>{hint}</small>
      )}
    </article>
  );
}
