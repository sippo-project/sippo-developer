import type { Metadata } from 'next';
import { BranchesPanel } from '@/features/admin';

export const metadata: Metadata = { title: 'Data Cabang' };

export default function CabangPage() {
  return <BranchesPanel />;
}
