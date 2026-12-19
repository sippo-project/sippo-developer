import type { SelectOption } from '@/shared/ui/atoms';

interface BaseField {
  id: string;
  label: string;
  fullWidth?: boolean;
}

export type SubmissionField =
  | (BaseField & { kind: 'select'; options: readonly SelectOption[] })
  | (BaseField & {
      kind: 'input';
      type: 'text' | 'number';
      placeholder: string;
    })
  | (BaseField & { kind: 'textarea'; rows: number; placeholder: string });

const toOptions = (labels: readonly string[]): SelectOption[] =>
  labels.map((label) => ({ value: label, label }));

/** Field form pengajuan (docs/design/index.html:142-150). */
export const SUBMISSION_FIELDS: readonly SubmissionField[] = [
  {
    id: 'cabang',
    label: 'Cabang',
    kind: 'select',
    options: toOptions(['Cabang Bandung']),
  },
  {
    id: 'divisi',
    label: 'Divisi',
    kind: 'select',
    options: toOptions(['Administrasi', 'Kasir', 'Gudang']),
  },
  {
    id: 'kategori',
    label: 'Kategori Barang',
    kind: 'select',
    options: toOptions(['ATK', 'Aset']),
  },
  {
    id: 'nama-barang',
    label: 'Nama Barang',
    kind: 'input',
    type: 'text',
    placeholder: 'Contoh: Kertas A4',
  },
  {
    id: 'jumlah',
    label: 'Jumlah Dibutuhkan',
    kind: 'input',
    type: 'number',
    placeholder: 'Contoh: 10',
  },
  {
    id: 'satuan',
    label: 'Satuan',
    kind: 'select',
    options: toOptions(['Rim', 'Unit', 'Box', 'Buah']),
  },
  {
    id: 'keterangan',
    label: 'Keterangan / Alasan Kebutuhan',
    kind: 'textarea',
    rows: 4,
    placeholder: 'Jelaskan kebutuhan barang...',
    fullWidth: true,
  },
];

export const PERIOD_INFO = [
  { body: 'Pengajuan kebutuhan dilakukan pada tanggal 1–10 setiap periode.' },
  {
    title: 'Setelah dikirim',
    body: 'Pengajuan akan diteruskan kepada Store Manager untuk diperiksa dan diberikan keputusan.',
  },
] as const;
