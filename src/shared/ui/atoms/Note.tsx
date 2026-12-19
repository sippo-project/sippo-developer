import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

interface NoteProps {
  children: ReactNode;
  className?: string;
}

export function Note({ children, className }: NoteProps) {
  return (
    <p className={cn('mt-0.5 text-tiny text-subtle', className)}>{children}</p>
  );
}
