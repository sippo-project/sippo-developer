import type { Metadata } from 'next';
import { UsersPanel } from '@/features/admin';

export const metadata: Metadata = { title: 'Data Pengguna' };

export default function PenggunaPage() {
  return <UsersPanel />;
}
