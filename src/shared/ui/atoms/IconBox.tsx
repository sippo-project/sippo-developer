import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

export type IconTone = 'blue' | 'orange' | 'green' | 'red' | 'purple' | 'info';

const toneClass: Record<IconTone, string> = {
  blue: 'bg-tone-blue text-tone-blue-content',
  orange: 'bg-tone-orange text-tone-orange-content',
  green: 'bg-tone-green text-tone-green-content',
  red: 'bg-tone-red text-tone-red-content',
  purple: 'bg-tone-purple text-tone-purple-content',
  info: 'bg-tone-info text-tone-info-content',
};

export type IconBoxSize = 'md' | 'lg' | 'circle';

const sizeClass: Record<IconBoxSize, string> = {
  md: 'size-[37px] rounded-[10px]',
  lg: 'size-[38px] flex-[0_0_38px] rounded-[10px]',
  circle: 'size-[29px] rounded-full',
};

interface IconBoxProps {
  tone: IconTone;
  size?: IconBoxSize;
  children: ReactNode;
  className?: string;
}

export function IconBox({
  tone,
  size = 'md',
  children,
  className,
}: IconBoxProps) {
  return (
    <div
      aria-hidden='true'
      className={cn(
        'grid shrink-0 place-items-center',
        toneClass[tone],
        sizeClass[size],
        className
      )}
    >
      {children}
    </div>
  );
}
