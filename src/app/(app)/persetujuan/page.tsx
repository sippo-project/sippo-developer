import type { Metadata } from 'next';
import { ReviewList } from '@/features/manager-review';
import { Pill } from '@/shared/ui/atoms';
import { PageHeading } from '@/shared/ui/organisms';

export const metadata: Metadata = { title: 'Persetujuan' };

export default function ManagerReviewPage() {
  return (
    <>
      <PageHeading
        eyebrow='STORE MANAGER'
        title='Pemeriksaan Pengajuan'
        description='Tinjau pengajuan dari divisi pada cabang Anda.'
        aside={<Pill>Periode November 2026</Pill>}
      />
      <ReviewList />
    </>
  );
}
