import { cn } from './cn';

describe('cn', () => {
  it('menggabungkan class dan membuang nilai falsy', () => {
    expect(cn('px-2', false, undefined, 'py-1')).toBe('px-2 py-1');
  });

  it('class Tailwind yang bentrok dimenangkan yang terakhir', () => {
    expect(cn('px-2 text-sm', 'px-4')).toBe('text-sm px-4');
  });

  it('ukuran teks kustom tidak bentrok dengan warna teks', () => {
    expect(cn('text-tiny', 'text-primary')).toBe('text-tiny text-primary');
  });

  it('ukuran teks kustom bentrok dengan ukuran teks lain', () => {
    expect(cn('text-caption', 'text-xs')).toBe('text-xs');
  });
});
