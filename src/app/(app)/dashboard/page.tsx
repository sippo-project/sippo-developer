import type { Metadata } from 'next';
import { DashboardView } from '@/features/dashboard';
import { RoleSwitch } from '@/features/workspace';
import { PageHeading } from '@/shared/ui/organisms';

export const metadata: Metadata = { title: 'Dashboard' };

export default function DashboardPage() {
  return (
    <>
      <PageHeading
        eyebrow='RUANG KERJA SIPPO'
        title='Dashboard'
        description='Informasi dan menu ditampilkan berdasarkan hak akses pengguna.'
        aside={<RoleSwitch />}
      />
      <DashboardView />
    </>
  );
}
