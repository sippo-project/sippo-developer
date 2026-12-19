import { Pill } from '@/shared/ui/atoms';
import { PageHeading } from '@/shared/ui/organisms';

export default function AdminLayout({
  children,
}: LayoutProps<'/pengelolaan-data'>) {
  return (
    <>
      <PageHeading
        eyebrow='ADMINISTRASI SISTEM'
        title='Pengelolaan Data'
        description='Pengelolaan master data, hak akses, periode pengajuan, dan riwayat aktivitas SIPPO.'
        aside={<Pill>Akses Admin</Pill>}
      />
      {children}
    </>
  );
}
