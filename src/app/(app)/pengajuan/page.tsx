import type { Metadata } from 'next';
import { SubmissionForm } from '@/features/submissions';
import { Pill } from '@/shared/ui/atoms';
import { PageHeading } from '@/shared/ui/organisms';

export const metadata: Metadata = { title: 'Form Pengajuan' };

export default function SubmissionPage() {
  return (
    <>
      <PageHeading
        eyebrow='USER DIVISI'
        title='Form Pengajuan Barang'
        description='Ajukan kebutuhan operasional berupa ATK atau aset untuk cabang.'
        aside={<Pill>Periode input: 1–10</Pill>}
      />
      <SubmissionForm />
    </>
  );
}
