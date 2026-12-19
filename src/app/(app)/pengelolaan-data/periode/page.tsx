import type { Metadata } from 'next';
import { PeriodPanel } from '@/features/admin';

export const metadata: Metadata = { title: 'Periode Pengajuan' };

export default function PeriodePage() {
  return <PeriodPanel />;
}
