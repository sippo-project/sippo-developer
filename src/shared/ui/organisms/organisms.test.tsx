import { render, screen } from '@testing-library/react';
import { DataTable, InfoPanel, PageHeading, Panel, StatGrid } from '.';

interface Row {
  id: string;
  barang: string;
  jumlah: number;
}

const rows: Row[] = [
  { id: 'REQ-1', barang: 'Kertas A4', jumlah: 10 },
  { id: 'REQ-2', barang: 'Pulpen', jumlah: 5 },
];

describe('DataTable', () => {
  const columns = [
    { key: 'barang', header: 'Barang' },
    {
      key: 'jumlah',
      header: 'Jumlah',
      cell: (row: Row) => `${row.jumlah} unit`,
    },
  ];

  it('merender header dan baris', () => {
    render(<DataTable columns={columns} rows={rows} getRowKey={(r) => r.id} />);
    expect(
      screen.getAllByRole('columnheader').map((th) => th.textContent)
    ).toEqual(['Barang', 'Jumlah']);
    expect(screen.getByText('Kertas A4')).toBeInTheDocument();
    expect(screen.getByText('5 unit')).toBeInTheDocument();
  });

  it('merender StatusValue sebagai badge', () => {
    render(
      <DataTable
        columns={[{ key: 'status', header: 'Status' }]}
        rows={[{ id: '1', status: { tone: 'waiting', label: 'Menunggu' } }]}
        getRowKey={(row) => row.id}
      />
    );
    expect(screen.getByText('Menunggu')).toHaveClass('badge');
  });

  it('menampilkan pesan kosong', () => {
    render(
      <DataTable
        columns={columns}
        rows={[]}
        getRowKey={(r: Row) => r.id}
        emptyMessage='Tidak ada pengajuan.'
      />
    );
    expect(screen.getByText('Tidak ada pengajuan.')).toBeInTheDocument();
  });
});

describe('Panel & PageHeading', () => {
  it('Panel dengan title merender heading dan aksi', () => {
    render(
      <Panel
        title='Data Pengguna'
        description='Contoh daftar'
        action={<button>Tambah</button>}
      >
        isi
      </Panel>
    );
    expect(
      screen.getByRole('heading', { level: 2, name: 'Data Pengguna' })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tambah' })).toBeInTheDocument();
  });

  it('PageHeading merender h1 dan eyebrow', () => {
    render(
      <PageHeading
        eyebrow='USER DIVISI'
        title='Form Pengajuan'
        description='Deskripsi'
      />
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'Form Pengajuan' })
    ).toBeInTheDocument();
    expect(screen.getByText('USER DIVISI')).toBeInTheDocument();
  });

  it('InfoPanel memisahkan section dengan divider', () => {
    render(
      <InfoPanel
        title='Informasi Periode'
        sections={[{ body: 'Satu' }, { title: 'Setelah dikirim', body: 'Dua' }]}
      />
    );
    expect(screen.getAllByRole('separator')).toHaveLength(1);
    expect(screen.getByText('Setelah dikirim')).toBeInTheDocument();
  });

  it('StatGrid compact memakai tiga kolom', () => {
    const { container } = render(<StatGrid columns={3}>x</StatGrid>);
    expect(container.firstChild).toHaveClass('grid-cols-3');
  });
});
