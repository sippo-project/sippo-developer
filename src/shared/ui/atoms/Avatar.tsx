import { cn } from '@/shared/lib/cn';

interface AvatarProps {
  initials: string;
  className?: string;
}

export function Avatar({ initials, className }: AvatarProps) {
  return (
    <div className={cn('avatar avatar-placeholder', className)}>
      <div className='w-[34px] rounded-full bg-avatar text-caption font-extrabold text-avatar-content'>
        <span>{initials}</span>
      </div>
    </div>
  );
}
