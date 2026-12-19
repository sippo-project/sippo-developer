import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

interface FormActionsProps {
  children: ReactNode;
  className?: string;
}

/** Baris tombol rata kanan di bawah form/panel (.form-actions). */
export function FormActions({ children, className }: FormActionsProps) {
  return (
    <div
      className={cn(
        'mt-[22px] flex flex-wrap items-center justify-end gap-[9px]',
        className
      )}
    >
      {children}
    </div>
  );
}
