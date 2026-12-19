import { render, screen } from '@testing-library/react';
import { TicketReview } from './TicketReview';

describe('TicketReview', () => {
  it('menampilkan input jumlah disetujui per barang', () => {
    render(<TicketReview />);
    expect(
      screen.getByLabelText('Jumlah disetujui IT untuk Kertas A4')
    ).toHaveValue('6');
    expect(screen.getByText('#TKT-BDG-011')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Simpan Pemeriksaan →' })
    ).toHaveAttribute('href', '/persetujuan-akhir');
  });
});
