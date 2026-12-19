'use client';

import { Printer } from 'lucide-react';
import { Button } from '@/shared/ui/atoms';

export function PrintButton() {
  return (
    <Button variant='secondary' fullWidth onClick={() => window.print()}>
      <Printer size={16} aria-hidden='true' /> Cetak Dokumen
    </Button>
  );
}
