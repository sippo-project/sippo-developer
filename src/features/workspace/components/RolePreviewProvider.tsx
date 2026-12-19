'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { DEFAULT_PREVIEW_ROLE } from '../data';
import type { PreviewRole } from '../data';
import type { ReactNode } from 'react';

interface RolePreviewValue {
  role: PreviewRole;
  setRole: (role: PreviewRole) => void;
}

const RolePreviewContext = createContext<RolePreviewValue | null>(null);

/** State pratinjau role untuk slicing UI; diganti RBAC nanti. */
export function RolePreviewProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<PreviewRole>(DEFAULT_PREVIEW_ROLE);
  const value = useMemo(() => ({ role, setRole }), [role]);
  return (
    <RolePreviewContext.Provider value={value}>
      {children}
    </RolePreviewContext.Provider>
  );
}

export function useRolePreview(): RolePreviewValue {
  const value = useContext(RolePreviewContext);
  if (!value) {
    throw new Error(
      'useRolePreview harus dipakai di dalam RolePreviewProvider'
    );
  }
  return value;
}
