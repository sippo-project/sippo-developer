import { Eyebrow } from '../atoms';
import type { ReactNode } from 'react';

interface PageHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
}

/** Judul halaman (.page-heading). */
export function PageHeading({
  eyebrow,
  title,
  description,
  aside,
}: PageHeadingProps) {
  return (
    <div className='mb-6 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end'>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className='mb-1.5 font-heading text-display font-extrabold tracking-[-0.6px]'>
          {title}
        </h1>
        <p className='leading-[1.55] text-muted'>{description}</p>
      </div>
      {aside}
    </div>
  );
}
