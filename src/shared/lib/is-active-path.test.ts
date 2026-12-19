import { isActivePath } from './is-active-path';

describe('isActivePath', () => {
  it('cocok untuk path yang sama', () => {
    expect(isActivePath('/dashboard', '/dashboard')).toBe(true);
  });

  it('cocok untuk sub-route', () => {
    expect(isActivePath('/pengelolaan-data/cabang', '/pengelolaan-data')).toBe(
      true
    );
  });

  it('tidak cocok untuk prefix yang bukan segmen', () => {
    expect(isActivePath('/persetujuan-akhir', '/persetujuan')).toBe(false);
  });

  it('menangani href dengan garis miring di akhir', () => {
    expect(isActivePath('/pengelolaan-data/role', '/pengelolaan-data/')).toBe(
      true
    );
  });
});
