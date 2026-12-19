import type { Metadata } from 'next';
import { FinalApproval, ResultDocument } from '@/features/final-approval';
import { Pill } from '@/shared/ui/atoms';
import { PageHeading } from '@/shared/ui/organisms';

export const metadata: Metadata = { title: 'Persetujuan Akhir' };

export default function FinalApprovalPage() {
  return (
    <>
      <PageHeading
        eyebrow='IT DEPARTMENT'
        title='Persetujuan Akhir'
        description='Catat persetujuan Finance secara manual dan selesaikan proses di SIPPO.'
        aside={<Pill>Tiket #TKT-BDG-011</Pill>}
      />
      <FinalApproval />
      <ResultDocument />
    </>
  );
}
