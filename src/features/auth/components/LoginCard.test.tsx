import { render, screen } from '@testing-library/react';
import { LoginCard } from './LoginCard';

describe('LoginCard', () => {
  it('menampilkan field wajib yang berlabel', () => {
    render(<LoginCard />);
    expect(screen.getByLabelText('Nama Pengguna')).toBeRequired();
    expect(screen.getByLabelText('Kata Sandi')).toHaveAttribute(
      'type',
      'password'
    );
  });

  it('kredensial tidak dikirim sebagai query string', () => {
    render(<LoginCard />);
    expect(screen.getByLabelText('Nama Pengguna')).not.toHaveAttribute('name');
    expect(screen.getByLabelText('Kata Sandi')).not.toHaveAttribute('name');
  });

  it('submit menuju dashboard', () => {
    render(<LoginCard />);
    const button = screen.getByRole('button', { name: 'Masuk' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button.closest('form')).toHaveAttribute('action', '/dashboard');
  });
});
