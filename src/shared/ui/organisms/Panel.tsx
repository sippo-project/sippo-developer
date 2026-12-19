import { cn } from '@/shared/lib/cn';
import { cardSurfaceClass } from '../surface';
import type { ReactNode } from 'react';

export type PanelVariant = 'default' | 'info' | 'super';

const variantClass: Record<PanelVariant, string> = {
  default: '',
  info: 'border-border-info bg-surface-info',
  super: 'border-border-super bg-surface-super',
};

interface PanelHeadingProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  eyebrow?: ReactNode;
}

/** Judul panel + aksi di kanan (.panel-heading). */
export function PanelHeading({
  title,
  description,
  action,
  eyebrow,
}: PanelHeadingProps) {
  return (
    <div className='mb-[17px] flex items-center justify-between gap-[15px]'>
      <div>
        {eyebrow}
        <PanelTitle>{title}</PanelTitle>
        {description && (
          <p className='text-caption leading-[1.55] text-muted'>
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function PanelTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={cn('mb-[5px] font-heading text-title font-bold', className)}>
      {children}
    </h2>
  );
}

interface PanelProps extends Partial<PanelHeadingProps> {
  as?: 'article' | 'aside' | 'section';
  id?: string;
  variant?: PanelVariant;
  padding?: 'md' | 'lg';
  children?: ReactNode;
  className?: string;
  'data-print-root'?: boolean;
}

/** Kartu konten putih (.panel). `title` mengaktifkan PanelHeading. */
export function Panel({
  as: Tag = 'article',
  id,
  variant = 'default',
  padding = 'md',
  title,
  description,
  action,
  eyebrow,
  children,
  className,
  ...rest
}: PanelProps) {
  return (
    <Tag
      id={id}
      className={cn(
        cardSurfaceClass,
        'mb-[17px] min-w-0 p-[15px]',
        padding === 'md' ? 'md:p-5' : 'md:p-[23px]',
        variantClass[variant],
        className
      )}
      {...rest}
    >
      {title && (
        <PanelHeading
          title={title}
          description={description}
          action={action}
          eyebrow={eyebrow}
        />
      )}
      {children}
    </Tag>
  );
}
