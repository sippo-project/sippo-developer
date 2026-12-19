'use client';

import { useRolePreview } from '@/features/workspace';
import { ROLE_DASHBOARDS } from '../data';
import { RoleDashboard } from './RoleDashboard';

/** Menampilkan dashboard sesuai role pratinjau yang dipilih. */
export function DashboardView() {
  const { role } = useRolePreview();
  return <RoleDashboard spec={ROLE_DASHBOARDS[role]} />;
}
