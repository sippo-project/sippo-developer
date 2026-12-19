import type { SelectOption } from '@/shared/ui/atoms';

export type PreviewRole = 'divisi' | 'manager' | 'it' | 'admin' | 'superadmin';

export const DEFAULT_PREVIEW_ROLE: PreviewRole = 'admin';

export const PREVIEW_ROLE_OPTIONS = [
  { value: 'divisi', label: 'User Divisi' },
  { value: 'manager', label: 'Store Manager' },
  { value: 'it', label: 'IT Department' },
  { value: 'admin', label: 'Admin' },
  { value: 'superadmin', label: 'Superadmin' },
] as const satisfies readonly (SelectOption & { value: PreviewRole })[];

export interface PreviewProfile {
  name: string;
  role: string;
  initials: string;
}

/** Profil demo per role (docs/design/index.html, script labels). */
export const PREVIEW_PROFILES: Record<PreviewRole, PreviewProfile> = {
  divisi: { name: 'Pengguna Demo', role: 'User Divisi', initials: 'UD' },
  manager: { name: 'Manager Demo', role: 'Store Manager', initials: 'SM' },
  it: { name: 'IT Demo', role: 'IT Department', initials: 'IT' },
  admin: { name: 'Admin Demo', role: 'Administrator', initials: 'AD' },
  superadmin: { name: 'Superadmin Demo', role: 'Superadmin', initials: 'SA' },
};

export function isPreviewRole(value: string): value is PreviewRole {
  return value in PREVIEW_PROFILES;
}
