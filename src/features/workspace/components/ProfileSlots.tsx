'use client';

import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { Avatar } from '@/shared/ui/atoms';
import { PREVIEW_PROFILES } from '../data';
import { useRolePreview } from './RolePreviewProvider';

function useProfile() {
  return PREVIEW_PROFILES[useRolePreview().role];
}

export function SidebarProfile() {
  const profile = useProfile();
  return (
    <>
      <div className='flex items-center gap-2.5'>
        <Avatar initials={profile.initials} />
        <div>
          <b className='text-xs'>{profile.name}</b>
          <small className='mt-[3px] block text-tiny text-sidebar-sub'>
            {profile.role}
          </small>
        </div>
      </div>
      <Link
        href='/login'
        className='mt-[17px] ml-1 flex items-center gap-1.5 text-xs text-sidebar-logout no-underline'
      >
        <LogOut size={16} aria-hidden='true' /> Keluar
      </Link>
    </>
  );
}

export function TopbarUser() {
  const profile = useProfile();
  return (
    <div className='flex items-center gap-[9px]'>
      <span
        className='size-[7px] rounded-full bg-status-online'
        aria-hidden='true'
      />
      Sistem Operasional
      <Avatar initials={profile.initials} className='ml-2' />
    </div>
  );
}
