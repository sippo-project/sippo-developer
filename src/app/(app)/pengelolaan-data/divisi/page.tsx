import type { Metadata } from 'next';
import { DivisionsPanel } from '@/features/admin';

export const metadata: Metadata = { title: 'Data Divisi' };

export default function DivisiPage() {
  return <DivisionsPanel />;
}
