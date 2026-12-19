import { fireEvent, render, screen } from '@testing-library/react';
import { RolePreviewProvider, RoleSwitch } from '@/features/workspace';
import { DashboardView } from './DashboardView';

describe('DashboardView', () => {
  it('menampilkan dashboard admin secara default dan berganti sesuai role', () => {
    render(
      <RolePreviewProvider>
        <RoleSwitch />
        <DashboardView />
      </RolePreviewProvider>
    );

    expect(
      screen.getByRole('heading', { name: 'Ringkasan Pengelolaan Sistem' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Kelola Data →' })).toHaveAttribute(
      'href',
      '/pengelolaan-data'
    );

    fireEvent.change(screen.getByLabelText('Pratinjau dashboard role'), {
      target: { value: 'divisi' },
    });

    expect(
      screen.getByRole('heading', { name: 'Ringkasan Pengajuan Saya' })
    ).toBeInTheDocument();
    expect(screen.getByText('Perlu revisi')).toHaveClass('badge');
  });
});
