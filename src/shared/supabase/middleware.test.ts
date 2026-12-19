// @vitest-environment node
import { NextRequest } from 'next/server';
import { updateSession } from './middleware';

describe('updateSession', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('meneruskan request tanpa memanggil Supabase bila env kosong', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
    const response = await updateSession(
      new NextRequest('http://localhost:3000/')
    );
    expect(response.status).toBe(200);
    expect(response.headers.get('x-middleware-next')).toBe('1');
  });
});
