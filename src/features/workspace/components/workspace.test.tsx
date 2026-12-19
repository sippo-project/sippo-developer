import { fireEvent, render, screen } from '@testing-library/react';
import { SidebarProfile, TopbarUser } from './ProfileSlots';
import { RolePreviewProvider } from './RolePreviewProvider';
import { RoleSwitch } from './RoleSwitch';

describe('pratinjau role', () => {
  it('mengganti profil sidebar dan avatar topbar saat role berubah', () => {
    render(
      <RolePreviewProvider>
        <RoleSwitch />
        <SidebarProfile />
        <TopbarUser />
      </RolePreviewProvider>
    );

    expect(screen.getByText('Admin Demo')).toBeInTheDocument();
    expect(screen.getAllByText('AD')).toHaveLength(2);

    fireEvent.change(screen.getByLabelText('Pratinjau dashboard role'), {
      target: { value: 'manager' },
    });

    expect(screen.getByText('Manager Demo')).toBeInTheDocument();
    expect(
      screen.getByText('Store Manager', { selector: 'small' })
    ).toBeInTheDocument();
    expect(screen.getAllByText('SM')).toHaveLength(2);
  });

  it('menolak dipakai di luar provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<RoleSwitch />)).toThrow(/RolePreviewProvider/);
  });
});
