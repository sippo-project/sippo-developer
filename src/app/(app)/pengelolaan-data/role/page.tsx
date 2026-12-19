import type { Metadata } from 'next';
import { RolesPanel } from '@/features/admin';

export const metadata: Metadata = { title: 'Role & Permission' };

export default function RolePage() {
  return <RolesPanel />;
}
