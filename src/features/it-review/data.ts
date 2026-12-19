export interface StockRow {
  item: string;
  category: string;
  requested: string;
  stock: string;
  approved: string;
}

/** docs/design/index.html:175-179 */
export const TICKET_SUMMARY = [
  { label: 'Nomor Tiket', value: '#TKT-BDG-011' },
  { label: 'Cabang', value: 'Bandung' },
  { label: 'Jumlah Pengajuan', value: '18 item' },
  { label: 'Status', value: 'Periksa stok' },
] as const;

export const STOCK_ROWS: readonly StockRow[] = [
  {
    item: 'Kertas A4',
    category: 'ATK',
    requested: '10 rim',
    stock: '6 rim',
    approved: '6',
  },
  {
    item: 'Pulpen',
    category: 'ATK',
    requested: '5 box',
    stock: '8 box',
    approved: '5',
  },
  {
    item: 'Kursi kerja',
    category: 'Aset',
    requested: '3 unit',
    stock: '2 unit',
    approved: '2',
  },
];
