import { Check } from 'lucide-react';
import { Badge, Button, Select, Textarea } from '@/shared/ui/atoms';
import { FormActions, FormField, KeyValueGrid } from '@/shared/ui/molecules';
import { InfoPanel, Panel, SplitLayout } from '@/shared/ui/organisms';
import { FINANCE_STATUS_OPTIONS, PROCESS_INFO, REVIEW_SUMMARY } from '../data';
import { PrintButton } from './PrintButton';

/** Ringkasan pemeriksaan + pencatatan persetujuan Finance (UI saja). */
export function FinalApproval() {
  return (
    <SplitLayout>
      <Panel
        title='Ringkasan Pemeriksaan'
        description='Pastikan data tiket telah diperiksa sebelum persetujuan akhir.'
        action={<Badge tone='waiting'>Menunggu final</Badge>}
      >
        <KeyValueGrid items={REVIEW_SUMMARY} />
        <FormField
          id='finance-status'
          label='Status Persetujuan Finance (dilakukan manual)'
          className={{ wrapper: 'my-4' }}
        >
          <Select id='finance-status' options={FINANCE_STATUS_OPTIONS} />
        </FormField>
        <FormField
          id='finance-note'
          label='Catatan Persetujuan'
          className={{ wrapper: 'my-4' }}
        >
          <Textarea
            id='finance-note'
            rows={3}
            placeholder='Masukkan catatan atau keterangan persetujuan Finance'
          />
        </FormField>
        <FormActions>
          <Button variant='secondary'>Simpan Catatan</Button>
          <Button>
            <Check size={16} aria-hidden='true' /> Setujui Akhir
          </Button>
        </FormActions>
      </Panel>
      <InfoPanel
        title='Informasi Proses'
        sections={PROCESS_INFO}
        footer={<PrintButton />}
      />
    </SplitLayout>
  );
}
