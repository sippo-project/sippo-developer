import Link from 'next/link';
import { cn } from '@/shared/lib/cn';
import type { ComponentProps } from 'react';

export type TextLinkSize = 'caption' | 'tiny' | 'inherit';

const sizeClass: Record<TextLinkSize, string> = {
  caption: 'text-caption',
  tiny: 'text-tiny',
  inherit: '',
};

export interface TextLinkProps extends ComponentProps<typeof Link> {
  size?: TextLinkSize;
}

export function TextLink({
  size = 'caption',
  className,
  ...props
}: TextLinkProps) {
  return (
    <Link
      className={cn(
        'font-bold whitespace-nowrap text-primary no-underline',
        sizeClass[size],
        className
      )}
      {...props}
    />
  );
}
