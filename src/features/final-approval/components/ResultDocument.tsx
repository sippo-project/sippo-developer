import { Badge, Eyebrow } from '@/shared/ui/atoms';
import { KeyValueGrid } from '@/shared/ui/molecules';
import { DataTable, Panel } from '@/shared/ui/organisms';
import {
  DOCUMENT_COLUMNS,
  DOCUMENT_META,
  DOCUMENT_ROWS,
  SIGNATURES,
} from '../data';

/** Pratinjau dokumen hasil; satu-satunya bagian yang dicetak (data-print-root). */
export function ResultDocument() {
  return (
    <Panel
      data-print-root
      eyebrow={<Eyebrow>DOKUMEN KELUARAN SIPPO</Eyebrow>}
      title='Pratinjau Dokumen Hasil Pengajuan'
      description='Contoh dokumen setelah pemeriksaan IT dan approval final.'
      action={
        <span data-print-hide>
          <Badge tone='approved'>Contoh dokumen</Badge>
        </span>
      }
    >
      <div className='mb-4 border-b border-line-doc px-3 py-[18px] text-center'>
        <h2 className='mb-1.5 font-heading text-heading font-bold'>
          RINGKASAN PENGAJUAN KEBUTUHAN OPERASIONAL
        </h2>
        <p className='text-xs text-doc-text'>
          Sistem Informasi Pengajuan dan Persetujuan Operasional Supermarket
          (SIPPO)
        </p>
      </div>
      <KeyValueGrid variant='bordered' items={DOCUMENT_META} />
      <DataTable
        columns={DOCUMENT_COLUMNS}
        rows={DOCUMENT_ROWS}
        getRowKey={(row) => row.no}
      />
      <div className='mt-4 rounded-lg bg-surface-doc px-3.5 py-3 text-xs leading-[1.6] [&>p]:my-1'>
        <p>
          <b>Persetujuan Finance:</b> Dilakukan secara manual di luar SIPPO.
          Status dan catatan persetujuan dicatat oleh IT.
        </p>
        <p>
          <b>Catatan:</b> Dokumen ini menjadi keluaran SIPPO untuk diserahkan
          kepada Finance dan Procurement. Pembayaran dan proses pembelian tidak
          dilakukan di dalam SIPPO.
        </p>
      </div>
      <div className='mt-[34px] mb-4 grid grid-cols-1 gap-3.5 text-center text-xs md:grid-cols-3 md:gap-5'>
        {SIGNATURES.map((signature) => (
          <div key={signature.name}>
            <span className='block'>{signature.caption}</span>
            <b className='mt-5 block underline md:mt-[42px]'>
              {signature.name}
            </b>
          </div>
        ))}
      </div>
      <p className='mb-[11px] text-center text-caption text-doc-faint'>
        Data pada pratinjau ini merupakan data contoh untuk kebutuhan prototype
        UI/UX.
      </p>
    </Panel>
  );
}
