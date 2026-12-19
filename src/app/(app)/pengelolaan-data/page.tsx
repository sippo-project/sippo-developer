import type { Metadata } from 'next';
import { AdminOverview } from '@/features/admin';

export const metadata: Metadata = { title: 'Pengelolaan Data' };

export default function AdminPage() {
  return <AdminOverview />;
}
