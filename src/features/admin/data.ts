import {
  Building2,
  CalendarClock,
  KeyRound,
  Network,
  ScrollText,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { IconTone } from '@/shared/ui/atoms';
import type { StatusValue } from '@/shared/ui/organisms';

export const ADMIN_BASE_PATH = '/pengelolaan-data';

export interface AdminMenuItem {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  icon: LucideIcon;
  tone: IconTone;
}

/** Kartu master data (docs/design/index.html:243-250). */
export const ADMIN_MENU: readonly AdminMenuItem[] = [
  {
    title: 'Pengguna',
    description: 'Tambah, lihat, ubah, dan kelola akun pengguna SIPPO.',
    linkLabel: 'Kelola pengguna →',
    href: `${ADMIN_BASE_PATH}/pengguna`,
    icon: Users,
    tone: 'blue',
  },
  {
    title: 'Role & Permission',
    description:
      'Atur peran dan hak akses User Divisi, Store Manager, IT, Finance, Procurement, Admin, dan Superadmin.',
    linkLabel: 'Kelola role →',
    href: `${ADMIN_BASE_PATH}/role`,
    icon: KeyRound,
    tone: 'purple',
  },
  {
    title: 'Cabang',
    description: 'Kelola data cabang supermarket yang menggunakan SIPPO.',
    linkLabel: 'Kelola cabang →',
    href: `${ADMIN_BASE_PATH}/cabang`,
    icon: Building2,
    tone: 'green',
  },
  {
    title: 'Divisi',
    description: 'Kelola data divisi yang berada pada masing-masing cabang.',
    linkLabel: 'Kelola divisi →',
    href: `${ADMIN_BASE_PATH}/divisi`,
    icon: Network,
    tone: 'orange',
  },
  {
    title: 'Periode Pengajuan',
    description:
      'Atur periode pengajuan per cabang, termasuk tanggal input dan jadwal review.',
    linkLabel: 'Atur periode →',
    href: `${ADMIN_BASE_PATH}/periode`,
    icon: CalendarClock,
    tone: 'purple',
  },
  {
    title: 'Audit Trail',
    description:
      'Pantau catatan pelaku, waktu, tindakan, status, dan keterangan aktivitas.',
    linkLabel: 'Lihat riwayat →',
    href: `${ADMIN_BASE_PATH}/audit-trail`,
    icon: ScrollText,
    tone: 'blue',
  },
];

const ACTIVE: StatusValue = { tone: 'approved', label: 'Aktif' };
const SUCCESS: StatusValue = { tone: 'approved', label: 'Berhasil' };

export const USER_COLUMNS = [
  { key: 'name', header: 'Nama Pengguna' },
  { key: 'role', header: 'Role' },
  { key: 'branch', header: 'Cabang' },
  { key: 'division', header: 'Divisi' },
  { key: 'status', header: 'Status' },
] as const;

export const USER_ROWS = [
  {
    name: 'Andi Pratama',
    role: 'User Divisi',
    branch: 'Bandung',
    division: 'Kasir',
    status: ACTIVE,
  },
  {
    name: 'Budi Santoso',
    role: 'Store Manager',
    branch: 'Bandung',
    division: '—',
    status: ACTIVE,
  },
  {
    name: 'Citra Lestari',
    role: 'IT Department',
    branch: 'Lintas cabang',
    division: 'IT',
    status: ACTIVE,
  },
  {
    name: 'Admin Demo',
    role: 'Admin',
    branch: 'Seluruh sistem',
    division: '—',
    status: ACTIVE,
  },
] as const;

export const ROLE_COLUMNS = [
  { key: 'role', header: 'Role' },
  { key: 'access', header: 'Hak Akses Utama' },
] as const;

export const ROLE_ROWS = [
  {
    role: 'User Divisi',
    access:
      'Membuat, melihat, mengirim, dan memperbaiki pengajuan divisinya sendiri.',
  },
  {
    role: 'Store Manager',
    access:
      'Meninjau, menyetujui, meminta revisi, atau menolak pengajuan pada cabangnya.',
  },
  {
    role: 'IT Department / Manager IT',
    access:
      'Memeriksa tiket beberapa cabang, menyesuaikan quantity, mencatat persetujuan Finance, dan approval final.',
  },
  {
    role: 'Finance',
    access:
      'Memberikan persetujuan secara manual di luar SIPPO dan menerima dokumen cetak; hasil persetujuan dicatat oleh IT.',
  },
  {
    role: 'Procurement',
    access:
      'Menerima dokumen hasil approval final untuk proses pengadaan lanjutan di luar SIPPO; tidak melakukan pembelian melalui SIPPO.',
  },
  {
    role: 'Admin',
    access:
      'Mengelola master data, periode, role, cabang, divisi, dan audit trail.',
  },
  {
    role: 'Superadmin',
    access:
      'Kendali penuh sistem dengan prosedur khusus untuk perubahan atau penghapusan akunnya.',
  },
] as const;

export const BRANCHES = [
  'Cabang Bandung',
  'Cabang Cimahi',
  'Cabang Garut',
] as const;

export const DIVISIONS = [
  { name: 'Administrasi', branch: 'Cabang Bandung' },
  { name: 'Kasir', branch: 'Cabang Bandung' },
  { name: 'Gudang', branch: 'Cabang Bandung' },
] as const;

export const PERIOD_SETTINGS = [
  { label: 'Periode', value: 'November 2026' },
  { label: 'Tanggal input divisi', value: '1–10 November' },
  { label: 'Mulai review Store Manager', value: '11 November' },
  { label: 'Cakupan', value: 'Per cabang' },
] as const;

export const AUDIT_COLUMNS = [
  { key: 'time', header: 'Waktu' },
  { key: 'user', header: 'Pengguna' },
  { key: 'role', header: 'Role' },
  { key: 'action', header: 'Tindakan' },
  { key: 'status', header: 'Status' },
  { key: 'note', header: 'Keterangan' },
] as const;

export const AUDIT_ROWS = [
  {
    time: '12 Nov 2026, 09:15',
    user: 'Budi Santoso',
    role: 'Store Manager',
    action: 'Menyetujui pengajuan #REQ-0260',
    status: SUCCESS,
    note: 'Pengajuan Gudang',
  },
  {
    time: '12 Nov 2026, 08:42',
    user: 'Andi Pratama',
    role: 'User Divisi',
    action: 'Mengirim pengajuan #REQ-0261',
    status: SUCCESS,
    note: 'Pengajuan ATK',
  },
  {
    time: '11 Nov 2026, 15:20',
    user: 'Admin Demo',
    role: 'Admin',
    action: 'Memperbarui periode cabang',
    status: SUCCESS,
    note: 'Periode November 2026',
  },
] as const;
