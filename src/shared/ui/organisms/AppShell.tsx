import { Sidebar } from './Sidebar';
import type { SidebarProps } from './Sidebar';
import type { ReactNode } from 'react';

interface AppShellProps extends Omit<SidebarProps, 'footer'> {
  sidebarFooter?: ReactNode;
  topbarStart: ReactNode;
  topbarEnd?: ReactNode;
  footerText: string;
  children: ReactNode;
}

/** Kerangka aplikasi: sidebar, topbar, konten, footer (.app-shell). */
export function AppShell({
  sidebarFooter,
  topbarStart,
  topbarEnd,
  footerText,
  children,
  ...sidebar
}: AppShellProps) {
  return (
    <div className='min-h-screen md:flex'>
      <Sidebar {...sidebar} footer={sidebarFooter} />
      <main className='w-full px-3.5 pb-5 md:ml-[210px] md:w-[calc(100%-210px)] md:px-[22px] md:pb-0 lg:ml-[248px] lg:w-[calc(100%-248px)] lg:px-[34px] lg:pb-[25px] print:m-0 print:w-full print:p-0'>
        <header className='flex h-[55px] items-center justify-between border-b border-line text-xs text-topbar md:h-[70px] print:hidden'>
          <div>{topbarStart}</div>
          {topbarEnd}
        </header>
        <div className='mx-auto max-w-[1400px] pt-[22px] pb-[15px] md:pt-[30px]'>
          {children}
        </div>
        <footer className='pt-[22px] pb-[5px] text-center text-tiny text-faint print:hidden'>
          {footerText}
        </footer>
      </main>
    </div>
  );
}
