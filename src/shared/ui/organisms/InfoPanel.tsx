import { Info } from 'lucide-react';
import { Divider, IconBox } from '../atoms';
import { Panel } from './Panel';
import type { ReactNode } from 'react';

export interface InfoSection {
  title?: string;
  body: string;
}

interface InfoPanelProps {
  title: string;
  sections: readonly InfoSection[];
  footer?: ReactNode;
}

/** Panel informasi samping (.info-panel). Section kedua dst. dipisah divider. */
export function InfoPanel({ title, sections, footer }: InfoPanelProps) {
  return (
    <Panel as='aside' variant='info'>
      <IconBox tone='info' size='circle' className='mb-3.5'>
        <Info size={16} strokeWidth={2.5} />
      </IconBox>
      <h3 className='mb-2 font-heading text-sm font-bold'>{title}</h3>
      {sections.map((section, index) => (
        <div key={section.title ?? index}>
          {index > 0 && <Divider />}
          {section.title && <b className='text-caption'>{section.title}</b>}
          <p className='mb-3.5 text-caption leading-[1.7] text-info-text'>
            {section.body}
          </p>
        </div>
      ))}
      {footer}
    </Panel>
  );
}
