import type { SelectOption } from '@/shared/ui/atoms';

/** docs/design/index.html:185-236 */
export const REVIEW_SUMMARY = [
  { label: 'Cabang', value: 'Bandung' },
  { label: 'Total Item', value: '18 item' },
  { label: 'Pemeriksaan IT', value: 'Selesai' },
] as const;

export const FINANCE_STATUS_OPTIONS: readonly SelectOption[] = [
  { value: 'approved', label: 'Sudah disetujui secara manual' },
  { value: 'pending', label: 'Belum disetujui' },
];

export const PROCESS_INFO = [
  {
    body: 'Persetujuan Finance dilakukan di luar SIPPO. IT hanya mencatat hasil persetujuan tersebut ke dalam sistem.',
  },
  {
    title: 'Dokumen akhir',
    body: 'Setelah approval final IT, dokumen hasil pengajuan dicetak dan diserahkan kepada Finance serta Procurement. Proses pembayaran Finance dan pembelian oleh Procurement tetap dilakukan di luar SIPPO.',
  },
] as const;

export const DOCUMENT_META = [
  { label: 'Nomor Tiket', value: '#TKT-BDG-011' },
  { label: 'Cabang', value: 'Bandung' },
  { label: 'Periode', value: 'November 2026' },
  { label: 'Status', value: 'Menunggu / Sesuai hasil approval final' },
] as const;

export interface DocumentRow {
  no: string;
  item: string;
  category: string;
  requested: string;
  approved: string;
}

export const DOCUMENT_ROWS: readonly DocumentRow[] = [
  {
    no: '1',
    item: 'Kertas A4',
    category: 'ATK',
    requested: '10 rim',
    approved: '6 rim',
  },
  {
    no: '2',
    item: 'Pulpen',
    category: 'ATK',
    requested: '5 box',
    approved: '5 box',
  },
  {
    no: '3',
    item: 'Kursi kerja',
    category: 'Aset',
    requested: '3 unit',
    approved: '2 unit',
  },
];

export const DOCUMENT_COLUMNS = [
  { key: 'no', header: 'No.' },
  { key: 'item', header: 'Nama Barang' },
  { key: 'category', header: 'Kategori' },
  { key: 'requested', header: 'Jumlah Diajukan' },
  { key: 'approved', header: 'Jumlah Disetujui IT' },
] as const;

export const SIGNATURES = [
  { caption: 'Diperiksa oleh,', name: 'IT Department' },
  { caption: 'Persetujuan manual,', name: 'Finance' },
  { caption: 'Dokumen diterima oleh,', name: 'Procurement' },
] as const;
