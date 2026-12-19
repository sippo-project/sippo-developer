import type { Metadata } from 'next';
import { AuditPanel } from '@/features/admin';

export const metadata: Metadata = { title: 'Audit Trail' };

export default function AuditTrailPage() {
  return <AuditPanel />;
}
