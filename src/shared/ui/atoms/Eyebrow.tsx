import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'mb-2 text-tiny font-extrabold tracking-[1.5px] text-primary',
        className
      )}
    >
      {children}
    </p>
  );
}
