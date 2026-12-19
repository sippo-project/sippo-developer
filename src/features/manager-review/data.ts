import type { StatusValue } from '@/shared/ui/organisms';

export interface ReviewRow {
  id: string;
  division: string;
  item: string;
  qty: string;
  category: string;
  status: StatusValue;
  action: string;
}

export const REVIEW_STATS = [
  { label: 'Menunggu Ditinjau', value: '12' },
  { label: 'Disetujui', value: '32' },
  { label: 'Perlu Revisi', value: '4' },
] as const;

const WAITING: StatusValue = { tone: 'waiting', label: 'Menunggu' };

/** docs/design/index.html:163-167 */
export const REVIEW_ROWS: readonly ReviewRow[] = [
  {
    id: '#REQ-0261',
    division: 'Kasir',
    item: 'Kertas struk',
    qty: '20 roll',
    category: 'ATK',
    status: WAITING,
    action: 'Periksa',
  },
  {
    id: '#REQ-0260',
    division: 'Gudang',
    item: 'Rak penyimpanan',
    qty: '2 unit',
    category: 'Aset',
    status: WAITING,
    action: 'Periksa',
  },
  {
    id: '#REQ-0259',
    division: 'Administrasi',
    item: 'Pulpen',
    qty: '5 box',
    category: 'ATK',
    status: { tone: 'revision', label: 'Revisi' },
    action: 'Lihat',
  },
];
