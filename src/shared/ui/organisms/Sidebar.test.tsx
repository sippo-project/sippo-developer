import { render, screen } from '@testing-library/react';
import { Sidebar } from './Sidebar';

const pathname = vi.hoisted(() => ({ current: '/dashboard' }));

vi.mock('next/navigation', () => ({
  usePathname: () => pathname.current,
}));

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: null },
  { href: '/persetujuan', label: 'Persetujuan', icon: null },
  { href: '/pengelolaan-data', label: 'Pengelolaan Data', icon: null },
];

function renderSidebar() {
  return render(
    <Sidebar
      brand={{ title: 'SIPPO', subtitle: 'Operasional', href: '/dashboard' }}
      navLabel='MENU UTAMA'
      navItems={navItems}
      footer={<span>Profil</span>}
    />
  );
}

describe('Sidebar', () => {
  it('menandai menu aktif sesuai pathname', () => {
    pathname.current = '/dashboard';
    renderSidebar();
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(
      screen.getByRole('link', { name: 'Persetujuan' })
    ).not.toHaveAttribute('aria-current');
  });

  it('sub-route mengaktifkan menu induk', () => {
    pathname.current = '/pengelolaan-data/cabang';
    renderSidebar();
    expect(
      screen.getByRole('link', { name: 'Pengelolaan Data' })
    ).toHaveAttribute('aria-current', 'page');
  });

  it('merender footer', () => {
    renderSidebar();
    expect(screen.getByText('Profil')).toBeInTheDocument();
  });
});
