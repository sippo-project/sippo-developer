import type { Metadata } from 'next';
import { DM_Sans, Manrope } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s · SIPPO',
    default: 'SIPPO — Sistem Informasi Pengajuan dan Pengelolaan Operasional',
  },
  description:
    'SIPPO sedang dibangun untuk mendukung pengajuan dan pengelolaan operasional dalam satu alur yang jelas.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='id'
      data-theme='sippo'
      className={`${dmSans.variable} ${manrope.variable}`}
    >
      <body className='bg-base-200 font-sans text-sm text-base-content print:bg-base-100'>
        {children}
      </body>
    </html>
  );
}
