import { fireEvent, render, screen } from '@testing-library/react';
import { FinalApproval } from './FinalApproval';
import { ResultDocument } from './ResultDocument';

describe('FinalApproval', () => {
  it('menampilkan select status Finance dan mencetak dokumen', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<FinalApproval />);
    expect(
      screen.getByLabelText('Status Persetujuan Finance (dilakukan manual)')
    ).toHaveDisplayValue('Sudah disetujui secara manual');
    fireEvent.click(screen.getByRole('button', { name: 'Cetak Dokumen' }));
    expect(print).toHaveBeenCalledOnce();
  });
});

describe('ResultDocument', () => {
  it('ditandai sebagai area cetak', () => {
    const { container } = render(<ResultDocument />);
    expect(container.querySelector('[data-print-root]')).toBeInTheDocument();
    expect(screen.getByText('Procurement')).toBeInTheDocument();
  });
});
