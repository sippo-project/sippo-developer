import { cn } from '@/shared/lib/cn';

const sizeClass = {
  md: 'size-12 rounded-[15px] text-[26px]',
  sm: 'size-[39px] rounded-[12px] text-[21px]',
} as const;

interface BrandMarkProps {
  size?: keyof typeof sizeClass;
  className?: string;
}

export function BrandMark({ size = 'md', className }: BrandMarkProps) {
  return (
    <span
      aria-hidden='true'
      className={cn(
        'grid shrink-0 place-items-center bg-linear-[145deg] from-brand-from to-primary font-heading font-extrabold text-primary-content shadow-brand',
        sizeClass[size],
        className
      )}
    >
      S
    </span>
  );
}
