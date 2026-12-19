import { render, screen } from '@testing-library/react';
import { AdminOverview } from './AdminOverview';
import { AuditPanel, BranchesPanel, UsersPanel } from './AdminPanels';

describe('AdminOverview', () => {
  it('kartu master data menuju sub-route masing-masing', () => {
    render(<AdminOverview />);
    expect(
      screen.getByRole('link', { name: 'Kelola cabang →' })
    ).toHaveAttribute('href', '/pengelolaan-data/cabang');
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(6);
    expect(
      screen.getByRole('heading', { name: 'Ketentuan Akun Superadmin' })
    ).toBeInTheDocument();
  });
});

describe('panel master data', () => {
  it('UsersPanel merender tabel pengguna', () => {
    render(<UsersPanel />);
    expect(screen.getAllByRole('row')).toHaveLength(5);
    expect(
      screen.getByRole('button', { name: 'Tambah Pengguna' })
    ).toBeInTheDocument();
  });

  it('BranchesPanel merender daftar cabang', () => {
    render(<BranchesPanel />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('AuditPanel punya pencarian', () => {
    render(<AuditPanel />);
    expect(
      screen.getByRole('searchbox', { name: 'Cari aktivitas...' })
    ).toBeInTheDocument();
  });
});
