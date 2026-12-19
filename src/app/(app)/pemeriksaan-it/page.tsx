import type { Metadata } from 'next';
import { TicketReview } from '@/features/it-review';
import { Pill } from '@/shared/ui/atoms';
import { PageHeading } from '@/shared/ui/organisms';

export const metadata: Metadata = { title: 'Pemeriksaan IT' };

export default function ItReviewPage() {
  return (
    <>
      <PageHeading
        eyebrow='IT DEPARTMENT'
        title='Tiket Cabang & Pemeriksaan Stok'
        description='Periksa tiket gabungan cabang dan sesuaikan jumlah berdasarkan stok.'
        aside={<Pill>Periode November 2026</Pill>}
      />
      <TicketReview />
    </>
  );
}
