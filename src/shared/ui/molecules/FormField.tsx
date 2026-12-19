import { cn } from '@/shared/lib/cn';
import { Label } from '../atoms';
import type { ReactNode } from 'react';

interface FormFieldProps {
  /** id kontrol di dalam field; dipakai untuk label dan pesan error. */
  id: string;
  label: string;
  error?: string;
  /** Membentang penuh di grid dua kolom (.full-field). */
  fullWidth?: boolean;
  children: ReactNode;
  className?: { wrapper?: string; label?: string };
}

export function FormField({
  id,
  label,
  error,
  fullWidth = false,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn(fullWidth && 'md:col-span-full', className?.wrapper)}>
      <Label htmlFor={id} className={className?.label}>
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className='mt-1 text-caption text-error'>
          {error}
        </p>
      )}
    </div>
  );
}
