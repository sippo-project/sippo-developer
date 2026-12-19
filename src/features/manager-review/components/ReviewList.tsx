import { Check, RotateCcw, X } from 'lucide-react';
import { Button, TextLink } from '@/shared/ui/atoms';
import { SearchInput, StatCard } from '@/shared/ui/molecules';
import { DataTable, Panel, StatGrid } from '@/shared/ui/organisms';
import { REVIEW_ROWS, REVIEW_STATS } from '../data';
import type { ReviewRow } from '../data';
import type { DataTableColumn } from '@/shared/ui/organisms';

const COLUMNS: readonly DataTableColumn<ReviewRow>[] = [
  { key: 'id', header: 'ID' },
  { key: 'division', header: 'Divisi' },
  { key: 'item', header: 'Barang' },
  { key: 'qty', header: 'Jumlah' },
  { key: 'category', header: 'Kategori' },
  { key: 'status', header: 'Status' },
  {
    key: 'action',
    header: 'Tindakan',
    cell: (row) => (
      <TextLink href='/persetujuan' size='inherit'>
        {row.action}
      </TextLink>
    ),
  },
];

function DecisionBox() {
  return (
    <div className='mt-[18px] rounded-[9px] bg-surface-soft p-[17px]'>
      <b className='text-xs'>Keputusan pengajuan terpilih</b>
      <p className='mt-[5px] mb-[13px] text-tiny leading-[1.55] text-muted'>
        Store Manager dapat menyetujui, meminta revisi, atau menolak pengajuan.
      </p>
      <div className='flex flex-wrap gap-2'>
        <Button variant='approve'>
          <Check size={16} aria-hidden='true' /> Setujui
        </Button>
        <Button variant='revise'>
          <RotateCcw size={16} aria-hidden='true' /> Minta Revisi
        </Button>
        <Button variant='reject'>
          <X size={16} aria-hidden='true' /> Tolak
        </Button>
      </div>
    </div>
  );
}

/** Statistik, daftar pengajuan divisi, dan kotak keputusan Store Manager. */
export function ReviewList() {
  return (
    <>
      <StatGrid columns={3}>
        {REVIEW_STATS.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </StatGrid>
      <Panel
        title='Daftar Pengajuan Divisi'
        description='Periksa detail kebutuhan sebelum memberikan keputusan.'
        action={<SearchInput placeholder='Cari pengajuan...' />}
      >
        <DataTable
          columns={COLUMNS}
          rows={REVIEW_ROWS}
          getRowKey={(row) => row.id}
        />
        <DecisionBox />
      </Panel>
    </>
  );
}
