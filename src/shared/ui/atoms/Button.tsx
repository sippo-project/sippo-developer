import Link from 'next/link';
import { cn } from '@/shared/lib/cn';
import type { ButtonHTMLAttributes, ComponentProps } from 'react';

export type ButtonVariant =
  'primary' | 'secondary' | 'approve' | 'revise' | 'reject';

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-content hover:bg-primary-hover',
  secondary: 'bg-btn-secondary text-btn-secondary-content',
  approve: 'bg-status-approved text-status-approved-content',
  revise: 'bg-status-waiting text-action-revise-content',
  reject: 'bg-status-revision text-action-reject-content',
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
}

export function buttonClassName({
  variant = 'primary',
  fullWidth = false,
  className,
}: ButtonStyleOptions): string {
  return cn(
    'btn h-auto min-h-0 gap-1.5 rounded-field border-0 px-[15px] py-[11px] font-sans text-caption leading-[normal] font-bold no-underline shadow-none [&>svg]:-my-px',
    variantClass[variant],
    fullWidth && 'w-full',
    className
  );
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleOptions {}

export function Button({
  variant,
  fullWidth,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, fullWidth, className })}
      {...props}
    />
  );
}

export interface ButtonLinkProps
  extends Omit<ComponentProps<typeof Link>, 'className'>, ButtonStyleOptions {}

export function ButtonLink({
  variant,
  fullWidth,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonClassName({ variant, fullWidth, className })}
      {...props}
    />
  );
}
