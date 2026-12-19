import { Plus } from 'lucide-react';
import { Badge, Button, Note } from '@/shared/ui/atoms';
import {
  KeyValueGrid,
  Notice,
  SearchInput,
  SimpleList,
} from '@/shared/ui/molecules';
import { DataTable, Panel } from '@/shared/ui/organisms';
import {
  AUDIT_COLUMNS,
  AUDIT_ROWS,
  BRANCHES,
  DIVISIONS,
  PERIOD_SETTINGS,
  ROLE_COLUMNS,
  ROLE_ROWS,
  USER_COLUMNS,
  USER_ROWS,
} from '../data';

const plusIcon = <Plus size={16} aria-hidden='true' />;

export function UsersPanel() {
  return (
    <Panel
      title='Data Pengguna'
      description='Contoh daftar akun dan role pengguna SIPPO.'
      action={<Button>{plusIcon} Tambah Pengguna</Button>}
    >
      <DataTable
        columns={USER_COLUMNS}
        rows={USER_ROWS}
        getRowKey={(row) => row.name}
      />
    </Panel>
  );
}

export function RolesPanel() {
  return (
    <Panel
      title='Role & Permission'
      description='Ringkasan pembatasan akses berdasarkan peran dalam SRS.'
    >
      <Notice>
        Hak akses dibedakan berdasarkan tugas masing-masing. Finance dan
        Procurement ditampilkan sebagai pihak terkait dokumen/approval manual,
        bukan sebagai modul pembayaran atau pembelian di SIPPO.
      </Notice>
      <DataTable
        columns={ROLE_COLUMNS}
        rows={ROLE_ROWS}
        getRowKey={(row) => row.role}
      />
    </Panel>
  );
}

export function BranchesPanel() {
  return (
    <Panel
      title='Data Cabang'
      description='Contoh master data cabang.'
      action={<Button variant='secondary'>{plusIcon} Tambah</Button>}
    >
      <SimpleList
        items={BRANCHES.map((title) => ({
          title,
          trailing: <Badge tone='approved'>Aktif</Badge>,
        }))}
      />
    </Panel>
  );
}

export function DivisionsPanel() {
  return (
    <Panel
      title='Data Divisi'
      description='Contoh divisi pada cabang.'
      action={<Button variant='secondary'>{plusIcon} Tambah</Button>}
    >
      <SimpleList
        items={DIVISIONS.map((division) => ({
          title: division.name,
          trailing: (
            <span className='leading-[1.55] text-muted'>{division.branch}</span>
          ),
        }))}
      />
    </Panel>
  );
}

export function PeriodPanel() {
  return (
    <Panel
      title='Pengaturan Periode Pengajuan'
      description='Periode dapat diatur untuk masing-masing cabang.'
      action={<Badge tone='approved'>Periode aktif</Badge>}
    >
      <KeyValueGrid variant='grid' items={PERIOD_SETTINGS} />
      <Note>
        Tanggal di atas merupakan contoh tampilan. SRS menetapkan input tanggal
        1–10 dan review Store Manager mulai tanggal 11.
      </Note>
    </Panel>
  );
}

export function AuditPanel() {
  return (
    <Panel
      title='Audit Trail'
      description='Catatan pelaku, waktu, tindakan, status, dan keterangan aktivitas pengguna.'
      action={<SearchInput placeholder='Cari aktivitas...' />}
    >
      <DataTable
        columns={AUDIT_COLUMNS}
        rows={AUDIT_ROWS}
        getRowKey={(row) => `${row.time}-${row.user}`}
      />
    </Panel>
  );
}
