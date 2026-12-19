'use client';

import { Label, Select } from '@/shared/ui/atoms';
import { isPreviewRole, PREVIEW_ROLE_OPTIONS } from '../data';
import { useRolePreview } from './RolePreviewProvider';

export function RoleSwitch() {
  const { role, setRole } = useRolePreview();
  return (
    <div className='flex w-full flex-col gap-1.5 md:w-auto md:min-w-[210px]'>
      <Label htmlFor='role-switch' variant='compact'>
        Pratinjau dashboard role
      </Label>
      <Select
        id='role-switch'
        size='compact'
        options={PREVIEW_ROLE_OPTIONS}
        value={role}
        onChange={(event) => {
          if (isPreviewRole(event.target.value)) setRole(event.target.value);
        }}
      />
    </div>
  );
}
