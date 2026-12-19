import { Badge, ButtonLink, Input } from '@/shared/ui/atoms';
import { FormActions, KeyValueGrid, Notice } from '@/shared/ui/molecules';
import { DataTable, Panel } from '@/shared/ui/organisms';
import { STOCK_ROWS, TICKET_SUMMARY } from '../data';
import type { StockRow } from '../data';
import type { DataTableColumn } from '@/shared/ui/organisms';

const COLUMNS: readonly DataTableColumn<StockRow>[] = [
  { key: 'item', header: 'Nama Barang' },
  { key: 'category', header: 'Kategori' },
  { key: 'requested', header: 'Jumlah Diajukan' },
  { key: 'stock', header: 'Stok Tersedia' },
  {
    key: 'approved',
    header: 'Jumlah Disetujui IT',
    cell: (row) => (
      <Input
        size='qty'
        defaultValue={row.approved}
        aria-label={`Jumlah disetujui IT untuk ${row.item}`}
      />
    ),
  },
];

/** Tiket cabang dan penyesuaian jumlah berdasarkan stok. */
export function TicketReview() {
  return (
    <Panel
      title='Tiket Pengajuan Cabang'
      description='Tiket cabang terbentuk otomatis setelah seluruh pengajuan divisi diputuskan Store Manager. Hanya pengajuan yang disetujui yang digabungkan ke dalam tiket.'
      action={<Badge tone='approved'>Tiket terbentuk</Badge>}
    >
      <Notice>
        Tiket ini hanya berisi pengajuan yang telah disetujui Store Manager.
        Pengajuan yang ditolak atau masih perlu revisi tidak dimasukkan.
      </Notice>
      <KeyValueGrid items={TICKET_SUMMARY} />
      <DataTable
        columns={COLUMNS}
        rows={STOCK_ROWS}
        getRowKey={(row) => row.item}
      />
      <FormActions>
        <span className='leading-[1.55] text-muted'>
          Jumlah dapat disesuaikan berdasarkan pemeriksaan stok.
        </span>
        <ButtonLink href='/persetujuan-akhir'>Simpan Pemeriksaan →</ButtonLink>
      </FormActions>
    </Panel>
  );
}
