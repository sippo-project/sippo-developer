import {
  CircleCheck,
  ClipboardList,
  FileCheck2,
  FilePlus2,
  LayoutGrid,
  Settings,
} from 'lucide-react';
import type { NavItem } from '@/shared/ui/organisms';

const ICON_SIZE = 20;

export const NAV_ITEMS: readonly NavItem[] = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: <LayoutGrid size={ICON_SIZE} />,
  },
  {
    href: '/pengajuan',
    label: 'Form Pengajuan',
    icon: <FilePlus2 size={ICON_SIZE} />,
  },
  {
    href: '/persetujuan',
    label: 'Persetujuan',
    icon: <CircleCheck size={ICON_SIZE} />,
  },
  {
    href: '/pemeriksaan-it',
    label: 'Pemeriksaan IT',
    icon: <ClipboardList size={ICON_SIZE} />,
  },
  {
    href: '/persetujuan-akhir',
    label: 'Persetujuan Akhir',
    icon: <FileCheck2 size={ICON_SIZE} />,
  },
  {
    href: '/pengelolaan-data',
    label: 'Pengelolaan Data',
    icon: <Settings size={ICON_SIZE} />,
  },
];
