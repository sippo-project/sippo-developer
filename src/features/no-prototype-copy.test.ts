import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['src/app', 'src/features', 'src/shared/ui'];
const FORBIDDEN = /prototype|ilustrasi untuk|data contoh/i;

function collect(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return collect(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name)
      ? [path]
      : [];
  });
}

describe('copy UI siap deploy', () => {
  it('tidak memuat teks prototype/contoh di kode aplikasi', () => {
    const offenders = ROOTS.flatMap(collect).filter((file) =>
      FORBIDDEN.test(readFileSync(file, 'utf8'))
    );
    expect(offenders).toEqual([]);
  });
});
