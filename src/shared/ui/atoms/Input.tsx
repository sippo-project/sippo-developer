import { cn } from '@/shared/lib/cn';
import { fieldBaseClass, fieldErrorClass } from './field-styles';
import type { InputHTMLAttributes } from 'react';

export type InputSize = 'md' | 'search' | 'qty';

const sizeClass: Record<InputSize, string> = {
  md: 'h-10 rounded-field px-3',
  search: 'h-[35px] max-w-[190px] rounded-field px-[11px]',
  qty: 'h-[31px] w-[75px] rounded-[6px] px-[7px]',
};

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size'
> {
  size?: InputSize;
  invalid?: boolean;
}

export function Input({
  size = 'md',
  invalid = false,
  className,
  ...props
}: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        'input',
        fieldBaseClass,
        sizeClass[size],
        invalid && fieldErrorClass,
        className
      )}
      {...props}
    />
  );
}
