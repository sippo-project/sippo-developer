import { cn } from '@/shared/lib/cn';

export function Divider({ className }: { className?: string }) {
  return (
    <div
      role='separator'
      className={cn('my-[17px] h-px bg-line-info', className)}
    />
  );
}
