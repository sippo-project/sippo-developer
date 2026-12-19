import { cn } from '@/shared/lib/cn';
import { fieldBaseClass, fieldErrorClass } from './field-styles';
import type { SelectHTMLAttributes } from 'react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type SelectSize = 'md' | 'compact';

const sizeClass: Record<SelectSize, string> = {
  md: 'h-[42px] rounded-field pl-3',
  compact: 'h-[38px] rounded-lg pl-3 text-caption font-semibold text-strong',
};

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'size' | 'children'
> {
  options: readonly SelectOption[];
  size?: SelectSize;
  invalid?: boolean;
}

/** Select native berbasis komponen `select` daisyUI. */
export function Select({
  options,
  size = 'md',
  invalid = false,
  className,
  ...props
}: SelectProps) {
  return (
    <select
      aria-invalid={invalid || undefined}
      className={cn(
        'select',
        fieldBaseClass,
        sizeClass[size],
        invalid && fieldErrorClass,
        className
      )}
      {...props}
    >
      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
          disabled={option.disabled}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}
