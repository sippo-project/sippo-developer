import { cn } from '@/shared/lib/cn';
import { fieldBaseClass, fieldErrorClass } from './field-styles';
import type { TextareaHTMLAttributes } from 'react';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export function Textarea({
  invalid = false,
  className,
  ...props
}: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(
        'textarea min-h-0 resize-y rounded-field px-3 py-[11px] align-baseline leading-[normal]',
        fieldBaseClass,
        invalid && fieldErrorClass,
        className
      )}
      {...props}
    />
  );
}
