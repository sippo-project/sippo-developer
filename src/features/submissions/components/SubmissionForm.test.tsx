import { render, screen } from '@testing-library/react';
import { SubmissionForm } from './SubmissionForm';

describe('SubmissionForm', () => {
  it('merender semua field berlabel dengan select daisyUI', () => {
    render(<SubmissionForm />);
    expect(screen.getByLabelText('Kategori Barang')).toHaveClass('select');
    expect(screen.getByLabelText('Satuan')).toHaveDisplayValue('Rim');
    expect(screen.getByLabelText('Jumlah Dibutuhkan')).toHaveAttribute(
      'type',
      'number'
    );
    expect(
      screen.getByLabelText('Keterangan / Alasan Kebutuhan')
    ).toHaveAttribute('rows', '4');
  });

  it('kirim pengajuan menuju halaman persetujuan', () => {
    render(<SubmissionForm />);
    expect(
      screen.getByRole('link', { name: 'Kirim Pengajuan →' })
    ).toHaveAttribute('href', '/persetujuan');
  });
});
