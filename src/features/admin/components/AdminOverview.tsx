import { Crown } from 'lucide-react';
import { IconBox, TextLink } from '@/shared/ui/atoms';
import { CardGrid, Panel, PanelTitle } from '@/shared/ui/organisms';
import { cardSurfaceClass } from '@/shared/ui/surface';
import { cn } from '@/shared/lib/cn';
import { ADMIN_MENU } from '../data';
import type { AdminMenuItem } from '../data';

function AdminCard({ item }: { item: AdminMenuItem }) {
  const Icon = item.icon;
  return (
    <article className={cn(cardSurfaceClass, 'p-[19px]')}>
      <IconBox tone={item.tone} className='mb-3'>
        <Icon size={20} />
      </IconBox>
      <h3 className='mb-[7px] font-heading text-[13px] font-bold'>
        {item.title}
      </h3>
      <p className='mb-3 min-h-[52px] text-tiny leading-[1.6] text-card-text'>
        {item.description}
      </p>
      <TextLink href={item.href} size='tiny'>
        {item.linkLabel}
      </TextLink>
    </article>
  );
}

/** Index Pengelolaan Data: kartu master data + ketentuan Superadmin. */
export function AdminOverview() {
  return (
    <>
      <div className='mt-2 mb-3.5'>
        <h2 className='mb-1 font-heading text-heading font-bold'>
          Master Data & Pengaturan
        </h2>
        <p className='leading-[1.55] text-muted'>
          Admin mengelola data pendukung operasional sistem.
        </p>
      </div>
      <CardGrid>
        {ADMIN_MENU.map((item) => (
          <AdminCard key={item.href} item={item} />
        ))}
      </CardGrid>
      <Panel
        variant='super'
        className='flex flex-col items-start gap-3.5 md:flex-row'
      >
        <IconBox tone='purple' size='lg'>
          <Crown size={20} />
        </IconBox>
        <div>
          <PanelTitle className='mt-px'>Ketentuan Akun Superadmin</PanelTitle>
          <p className='leading-[1.55] text-muted'>
            SRS menetapkan hanya terdapat satu akun Superadmin yang dipegang tim
            IT. Perubahan atau penghapusan akun ini hanya dapat dilakukan
            melalui prosedur khusus tim IT, bukan melalui pengelolaan akun
            biasa.
          </p>
        </div>
      </Panel>
    </>
  );
}
