import {
  Building2,
  CircleCheck,
  Clock,
  Crown,
  FileCheck2,
  FileText,
  Plus,
  RotateCcw,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PreviewRole } from '@/features/workspace';
import type { IconTone } from '@/shared/ui/atoms';
import type { StatusValue } from '@/shared/ui/organisms';

type Row = Record<string, string | StatusValue>;

export interface DashboardStat {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone: IconTone;
}

interface LinkSpec {
  label: string;
  href: string;
}

interface CtaSpec extends LinkSpec {
  icon?: LucideIcon;
}

export interface TablePanelSpec {
  kind: 'table';
  title: string;
  description: string;
  link: LinkSpec;
  columns: readonly { key: string; header: string }[];
  rows: readonly Row[];
}

export interface TextPanelSpec {
  kind: 'text';
  title: string;
  text: string;
  link?: LinkSpec;
}

export interface RoleDashboardSpec {
  tag: string;
  tagTone: 'blue' | 'purple';
  title: string;
  description: string;
  cta: CtaSpec;
  stats: readonly DashboardStat[];
  panels: readonly (TablePanelSpec | TextPanelSpec)[];
  /** `split`: panel pertama + kedua berdampingan (.content-grid). */
  layout: 'stack' | 'split';
}

const WAITING: StatusValue = { tone: 'waiting', label: 'Menunggu' };

/** Konten dashboard per role (docs/design/index.html:55-134). */
export const ROLE_DASHBOARDS: Record<PreviewRole, RoleDashboardSpec> = {
  divisi: {
    tag: 'USER DIVISI',
    tagTone: 'blue',
    title: 'Ringkasan Pengajuan Saya',
    description: 'Pantau pengajuan ATK dan aset dari divisi serta cabang Anda.',
    cta: { label: 'Buat Pengajuan', href: '/pengajuan', icon: Plus },
    layout: 'stack',
    stats: [
      {
        label: 'Total Pengajuan Saya',
        value: '8',
        hint: 'Periode berjalan',
        icon: FileText,
        tone: 'blue',
      },
      {
        label: 'Menunggu Pemeriksaan',
        value: '2',
        hint: 'Menunggu Store Manager',
        icon: Clock,
        tone: 'orange',
      },
      {
        label: 'Disetujui',
        value: '5',
        hint: 'Pengajuan disetujui',
        icon: CircleCheck,
        tone: 'green',
      },
      {
        label: 'Perlu Perbaikan',
        value: '1',
        hint: 'Periksa catatan revisi',
        icon: RotateCcw,
        tone: 'red',
      },
    ],
    panels: [
      {
        kind: 'table',
        title: 'Riwayat Pengajuan Saya',
        description: 'Pengguna hanya melihat pengajuan dari divisinya sendiri.',
        link: { label: 'Buat pengajuan +', href: '/pengajuan' },
        columns: [
          { key: 'id', header: 'ID Pengajuan' },
          { key: 'item', header: 'Barang' },
          { key: 'category', header: 'Kategori' },
          { key: 'date', header: 'Tanggal' },
          { key: 'status', header: 'Status' },
        ],
        rows: [
          {
            id: '#REQ-0261',
            item: 'Kertas A4',
            category: 'ATK',
            date: '12 Nov 2026',
            status: WAITING,
          },
          {
            id: '#REQ-0254',
            item: 'Pulpen',
            category: 'ATK',
            date: '08 Nov 2026',
            status: { tone: 'approved', label: 'Disetujui' },
          },
          {
            id: '#REQ-0248',
            item: 'Kursi kerja',
            category: 'Aset',
            date: '05 Nov 2026',
            status: { tone: 'revision', label: 'Perlu revisi' },
          },
        ],
      },
    ],
  },
  manager: {
    tag: 'STORE MANAGER',
    tagTone: 'blue',
    title: 'Ringkasan Pemeriksaan Cabang',
    description:
      'Tinjau pengajuan dari berbagai divisi di cabang yang menjadi tanggung jawab Anda.',
    cta: { label: 'Periksa Pengajuan →', href: '/persetujuan' },
    layout: 'stack',
    stats: [
      {
        label: 'Menunggu Ditinjau',
        value: '12',
        hint: 'Perlu keputusan',
        icon: Clock,
        tone: 'orange',
      },
      {
        label: 'Disetujui',
        value: '32',
        hint: 'Periode berjalan',
        icon: CircleCheck,
        tone: 'green',
      },
      {
        label: 'Perlu Revisi',
        value: '4',
        hint: 'Menunggu perbaikan',
        icon: RotateCcw,
        tone: 'red',
      },
      {
        label: 'Total Divisi',
        value: '6',
        hint: 'Dalam cabang Anda',
        icon: FileText,
        tone: 'blue',
      },
    ],
    panels: [
      {
        kind: 'table',
        title: 'Pengajuan Menunggu Keputusan',
        description: 'Hanya pengajuan dari cabang yang dikelola.',
        link: { label: 'Lihat semua →', href: '/persetujuan' },
        columns: [
          { key: 'id', header: 'ID' },
          { key: 'division', header: 'Divisi' },
          { key: 'item', header: 'Barang' },
          { key: 'qty', header: 'Jumlah' },
          { key: 'status', header: 'Status' },
        ],
        rows: [
          {
            id: '#REQ-0261',
            division: 'Kasir',
            item: 'Kertas struk',
            qty: '20 roll',
            status: WAITING,
          },
          {
            id: '#REQ-0260',
            division: 'Gudang',
            item: 'Rak penyimpanan',
            qty: '2 unit',
            status: WAITING,
          },
          {
            id: '#REQ-0257',
            division: 'Administrasi',
            item: 'Tinta printer',
            qty: '3 unit',
            status: WAITING,
          },
        ],
      },
    ],
  },
  it: {
    tag: 'IT DEPARTMENT',
    tagTone: 'blue',
    title: 'Ringkasan Tiket dan Pemeriksaan',
    description:
      'Pantau tiket cabang, penyesuaian jumlah berdasarkan stok, dan pencatatan persetujuan Finance.',
    cta: { label: 'Buka Pemeriksaan IT →', href: '/pemeriksaan-it' },
    layout: 'stack',
    stats: [
      {
        label: 'Tiket Cabang',
        value: '18',
        hint: 'Tiket terbentuk',
        icon: FileText,
        tone: 'blue',
      },
      {
        label: 'Perlu Pemeriksaan Stok',
        value: '5',
        hint: 'Menunggu IT',
        icon: Clock,
        tone: 'orange',
      },
      {
        label: 'Menunggu Catatan Finance',
        value: '3',
        hint: 'Persetujuan manual',
        icon: FileCheck2,
        tone: 'purple',
      },
      {
        label: 'Approval Final',
        value: '10',
        hint: 'Selesai diproses',
        icon: CircleCheck,
        tone: 'green',
      },
    ],
    panels: [
      {
        kind: 'table',
        title: 'Daftar Tiket Cabang',
        description:
          'Tiket terbentuk otomatis dari pengajuan yang disetujui Store Manager.',
        link: { label: 'Lihat pemeriksaan →', href: '/pemeriksaan-it' },
        columns: [
          { key: 'ticket', header: 'Nomor Tiket' },
          { key: 'branch', header: 'Cabang' },
          { key: 'items', header: 'Jumlah Item' },
          { key: 'stage', header: 'Tahap' },
          { key: 'status', header: 'Status' },
        ],
        rows: [
          {
            ticket: '#TKT-BDG-011',
            branch: 'Bandung',
            items: '18 item',
            stage: 'Pemeriksaan stok',
            status: WAITING,
          },
          {
            ticket: '#TKT-CMH-008',
            branch: 'Cimahi',
            items: '12 item',
            stage: 'Pencatatan Finance',
            status: { tone: 'revision', label: 'Proses' },
          },
          {
            ticket: '#TKT-GRT-004',
            branch: 'Garut',
            items: '9 item',
            stage: 'Approval final',
            status: { tone: 'approved', label: 'Selesai' },
          },
        ],
      },
    ],
  },
  admin: {
    tag: 'ADMIN',
    tagTone: 'blue',
    title: 'Ringkasan Pengelolaan Sistem',
    description:
      'Kelola master data dan pantau aktivitas SIPPO sesuai kewenangan Admin.',
    cta: { label: 'Kelola Data →', href: '/pengelolaan-data' },
    layout: 'split',
    stats: [
      {
        label: 'Pengguna Terdaftar',
        value: '48',
        hint: 'Seluruh role',
        icon: Users,
        tone: 'blue',
      },
      {
        label: 'Cabang',
        value: '8',
        hint: 'Terdaftar di sistem',
        icon: Building2,
        tone: 'green',
      },
      {
        label: 'Divisi',
        value: '24',
        hint: 'Data master divisi',
        icon: FileText,
        tone: 'orange',
      },
      {
        label: 'Periode Aktif',
        value: '1',
        hint: 'Pengajuan tanggal 1–10',
        icon: Clock,
        tone: 'purple',
      },
    ],
    panels: [
      {
        kind: 'table',
        title: 'Aktivitas Sistem Terbaru',
        description: 'Ringkasan audit trail pengguna.',
        link: {
          label: 'Lihat audit trail →',
          href: '/pengelolaan-data/audit-trail',
        },
        columns: [
          { key: 'time', header: 'Waktu' },
          { key: 'user', header: 'Pengguna' },
          { key: 'activity', header: 'Aktivitas' },
        ],
        rows: [
          {
            time: '12 Nov 2026, 09:15',
            user: 'Store Manager',
            activity: 'Menyetujui #REQ-0260',
          },
          {
            time: '12 Nov 2026, 08:42',
            user: 'User Divisi',
            activity: 'Mengirim #REQ-0261',
          },
        ],
      },
      {
        kind: 'text',
        title: 'Akses Admin',
        text: 'Admin mengelola master data, role, periode, dan riwayat aktivitas. Pengelolaan akun Superadmin memiliki prosedur khusus.',
        link: { label: 'Buka pengelolaan data →', href: '/pengelolaan-data' },
      },
    ],
  },
  superadmin: {
    tag: 'SUPERADMIN',
    tagTone: 'purple',
    title: 'Kontrol Sistem Tingkat Tertinggi',
    description: 'Superadmin merupakan satu akun khusus yang dipegang tim IT.',
    cta: { label: 'Lihat Pengelolaan →', href: '/pengelolaan-data' },
    layout: 'stack',
    stats: [
      {
        label: 'Akun Superadmin',
        value: '1',
        hint: 'Satu akun khusus',
        icon: Crown,
        tone: 'purple',
      },
      {
        label: 'Pengguna Terdaftar',
        value: '48',
        hint: 'Seluruh role',
        icon: Users,
        tone: 'blue',
      },
      {
        label: 'Cabang',
        value: '8',
        hint: 'Terdaftar di sistem',
        icon: Building2,
        tone: 'green',
      },
      {
        label: 'Periode Aktif',
        value: '1',
        hint: 'Periode berjalan',
        icon: Clock,
        tone: 'orange',
      },
    ],
    panels: [
      {
        kind: 'text',
        title: 'Ketentuan Akun Superadmin',
        text: 'Superadmin memiliki kendali penuh atas sistem. Perubahan atau penghapusan akun Superadmin tidak dilakukan melalui pengelolaan akun biasa, tetapi hanya melalui prosedur khusus tim IT.',
      },
    ],
  },
};
