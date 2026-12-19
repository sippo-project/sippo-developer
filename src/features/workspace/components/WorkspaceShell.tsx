import { AppShell } from '@/shared/ui/organisms';
import { NAV_ITEMS } from '../nav';
import { SidebarProfile, TopbarUser } from './ProfileSlots';
import { RolePreviewProvider } from './RolePreviewProvider';
import type { ReactNode } from 'react';

export function WorkspaceShell({ children }: { children: ReactNode }) {
  return (
    <RolePreviewProvider>
      <AppShell
        brand={{
          title: 'SIPPO',
          subtitle: 'Operasional Supermarket',
          href: '/dashboard',
        }}
        navLabel='MENU UTAMA'
        navItems={NAV_ITEMS}
        sidebarFooter={<SidebarProfile />}
        topbarStart={
          <>
            <span className='text-breadcrumb'>SIPPO /</span>{' '}
            <b className='text-base-content'>Ruang Kerja</b>
          </>
        }
        topbarEnd={<TopbarUser />}
        footerText='SIPPO · Sistem Informasi Pengajuan dan Persetujuan Operasional'
      >
        {children}
      </AppShell>
    </RolePreviewProvider>
  );
}
