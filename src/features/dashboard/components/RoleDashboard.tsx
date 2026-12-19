import { ButtonLink, Divider, Pill, TextLink } from '@/shared/ui/atoms';
import { StatCard } from '@/shared/ui/molecules';
import {
  DataTable,
  Panel,
  PanelTitle,
  SplitLayout,
  StatGrid,
} from '@/shared/ui/organisms';
import { cardSurfaceClass } from '@/shared/ui/surface';
import { cn } from '@/shared/lib/cn';
import type { RoleDashboardSpec, TablePanelSpec, TextPanelSpec } from '../data';

function TablePanel({ panel }: { panel: TablePanelSpec }) {
  return (
    <Panel
      title={panel.title}
      description={panel.description}
      action={<TextLink href={panel.link.href}>{panel.link.label}</TextLink>}
    >
      <DataTable
        columns={panel.columns}
        rows={panel.rows}
        getRowKey={(_, index) => String(index)}
      />
    </Panel>
  );
}

function TextPanel({ panel }: { panel: TextPanelSpec }) {
  return (
    <Panel>
      <PanelTitle>{panel.title}</PanelTitle>
      <p className='leading-[1.55] text-muted'>{panel.text}</p>
      {panel.link && (
        <>
          <Divider />
          <TextLink href={panel.link.href}>{panel.link.label}</TextLink>
        </>
      )}
    </Panel>
  );
}

/** Satu template dashboard; isi per role datang dari ROLE_DASHBOARDS. */
export function RoleDashboard({ spec }: { spec: RoleDashboardSpec }) {
  const CtaIcon = spec.cta.icon;
  const panels = spec.panels.map((panel) =>
    panel.kind === 'table' ? (
      <TablePanel key={panel.title} panel={panel} />
    ) : (
      <TextPanel key={panel.title} panel={panel} />
    )
  );

  return (
    <div>
      <div
        className={cn(
          cardSurfaceClass,
          'mb-4 flex flex-col items-start justify-between gap-[18px] px-[21px] py-[19px] shadow-none md:flex-row md:items-center'
        )}
      >
        <div>
          <Pill variant='tag' tone={spec.tagTone}>
            {spec.tag}
          </Pill>
          <h2 className='mt-[7px] mb-[5px] font-heading text-heading font-bold'>
            {spec.title}
          </h2>
          <p className='leading-[1.55] text-muted'>{spec.description}</p>
        </div>
        <ButtonLink href={spec.cta.href}>
          {CtaIcon && <CtaIcon size={16} aria-hidden='true' />}
          {spec.cta.label}
        </ButtonLink>
      </div>
      <StatGrid className='mb-[17px]'>
        {spec.stats.map(({ icon: Icon, ...stat }) => (
          <StatCard key={stat.label} {...stat} icon={<Icon size={20} />} />
        ))}
      </StatGrid>
      {spec.layout === 'split' ? <SplitLayout>{panels}</SplitLayout> : panels}
    </div>
  );
}
