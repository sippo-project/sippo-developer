'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandMark } from '../atoms';
import { cn } from '@/shared/lib/cn';
import { isActivePath } from '@/shared/lib/is-active-path';
import type { ReactNode } from 'react';

export interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
}

export interface SidebarProps {
  brand: { title: string; subtitle: string; href: string };
  navLabel: string;
  navItems: readonly NavItem[];
  footer?: ReactNode;
}

/** Sidebar navy (.sidebar); di mobile menjadi bar atas dengan nav horizontal. */
export function Sidebar({ brand, navLabel, navItems, footer }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className='relative block w-full bg-secondary p-[13px] text-secondary-content md:fixed md:inset-y-0 md:left-0 md:flex md:w-[210px] md:flex-col md:px-[17px] md:py-[25px] lg:w-[248px] print:hidden'>
      <Link
        href={brand.href}
        className='flex items-center gap-[11px] px-[5px] pb-[13px] text-secondary-content no-underline md:px-[9px] md:pb-[30px]'
      >
        <BrandMark size='sm' />
        <span>
          <b className='font-heading text-[19px] font-extrabold tracking-[0.4px]'>
            {brand.title}
          </b>
          <small className='mt-0.5 block text-tiny text-sidebar-sub'>
            {brand.subtitle}
          </small>
        </span>
      </Link>
      <div className='hidden px-3 pb-3 text-tiny font-bold tracking-[1.4px] text-sidebar-label md:block'>
        {navLabel}
      </div>
      <nav
        aria-label={navLabel}
        className='flex gap-1.5 overflow-x-auto md:grid'
      >
        {navItems.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-[9px] px-2.5 py-[9px] text-caption font-medium whitespace-nowrap text-sidebar-link no-underline transition-colors duration-200 hover:bg-secondary-content/9 hover:text-secondary-content focus-visible:bg-secondary-content/9 focus-visible:text-secondary-content md:px-[13px] md:py-3 md:text-sm',
                active && 'bg-secondary-content/9 text-secondary-content'
              )}
            >
              <span
                className='flex h-6 w-[18px] items-center justify-center md:h-[22px]'
                aria-hidden='true'
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      {footer && (
        <div className='mt-auto hidden border-t border-secondary-content/12 px-[7px] pt-[17px] md:block'>
          {footer}
        </div>
      )}
    </aside>
  );
}
