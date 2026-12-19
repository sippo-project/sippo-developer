import { render, screen } from '@testing-library/react';
import { ReviewList } from './ReviewList';

describe('ReviewList', () => {
  it('menampilkan daftar pengajuan dan tombol keputusan', () => {
    render(<ReviewList />);
    expect(screen.getAllByRole('row')).toHaveLength(4);
    expect(screen.getAllByRole('link', { name: 'Periksa' })).toHaveLength(2);
    for (const name of ['Setujui', 'Minta Revisi', 'Tolak']) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    }
  });
});
