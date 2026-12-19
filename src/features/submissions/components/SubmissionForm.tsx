import { Button, ButtonLink, Input, Select, Textarea } from '@/shared/ui/atoms';
import { FormActions, FormField } from '@/shared/ui/molecules';
import { InfoPanel, Panel, SplitLayout } from '@/shared/ui/organisms';
import { PERIOD_INFO, SUBMISSION_FIELDS } from '../data';
import type { SubmissionField } from '../data';

function FieldControl({ field }: { field: SubmissionField }) {
  switch (field.kind) {
    case 'select':
      return <Select id={field.id} options={field.options} />;
    case 'input':
      return (
        <Input
          id={field.id}
          type={field.type}
          placeholder={field.placeholder}
        />
      );
    case 'textarea':
      return (
        <Textarea
          id={field.id}
          rows={field.rows}
          placeholder={field.placeholder}
        />
      );
  }
}

/** Form pengajuan barang + panel informasi periode (UI saja). */
export function SubmissionForm() {
  return (
    <SplitLayout variant='form'>
      <Panel
        padding='lg'
        title='Informasi Pengajuan'
        description='Lengkapi data kebutuhan barang'
        action={
          <span className='text-tiny font-bold text-primary'>01 / 02</span>
        }
      >
        <div className='grid grid-cols-1 gap-x-[15px] gap-y-[17px] md:grid-cols-2'>
          {SUBMISSION_FIELDS.map((field) => (
            <FormField
              key={field.id}
              id={field.id}
              label={field.label}
              fullWidth={field.fullWidth}
            >
              <FieldControl field={field} />
            </FormField>
          ))}
        </div>
        <FormActions>
          <Button variant='secondary'>Simpan Draft</Button>
          <ButtonLink href='/persetujuan'>Kirim Pengajuan →</ButtonLink>
        </FormActions>
      </Panel>
      <InfoPanel title='Informasi Periode' sections={PERIOD_INFO} />
    </SplitLayout>
  );
}
