import { BrandMark, Button, Eyebrow, Input, Label } from '@/shared/ui/atoms';

/**
 * Kartu login (docs/design/login.html). Hanya UI: submit menuju /dashboard.
 * Input sengaja tanpa atribut `name` agar kredensial tidak masuk query string.
 */
export function LoginCard() {
  return (
    <section className='flex min-h-screen items-center justify-center bg-linear-135 from-login-from to-login-to p-6'>
      <div className='w-[min(430px,100%)] rounded-[18px] bg-base-100 px-[23px] py-[30px] text-center shadow-login md:p-[42px]'>
        <BrandMark className='mx-auto mb-5' />
        <Eyebrow>SISTEM INFORMASI PENGAJUAN DAN PERSETUJUAN</Eyebrow>
        <h1 className='my-2 font-heading text-display font-extrabold'>
          Masuk ke SIPPO
        </h1>
        <p className='leading-[1.55] text-muted'>
          Silakan masuk menggunakan akun yang telah terdaftar.
        </p>
        <form action='/dashboard' method='get'>
          <Label htmlFor='username' variant='login'>
            Nama Pengguna
          </Label>
          <Input
            id='username'
            type='text'
            placeholder='Masukkan nama pengguna'
            autoComplete='username'
            required
          />
          <Label htmlFor='password' variant='login'>
            Kata Sandi
          </Label>
          <Input
            id='password'
            type='password'
            placeholder='Masukkan kata sandi'
            autoComplete='current-password'
            required
          />
          <Button type='submit' fullWidth className='mt-[23px]'>
            Masuk
          </Button>
        </form>
        <p className='leading-[1.55] text-muted'>
          Prototype UI/UX — data dan akun pada tampilan ini merupakan contoh.
        </p>
      </div>
    </section>
  );
}
