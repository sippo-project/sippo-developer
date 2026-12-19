import { render, screen } from '@testing-library/react';
import { Input } from '../atoms';
import {
  FormField,
  KeyValueGrid,
  Notice,
  SearchInput,
  SimpleList,
  StatCard,
} from '.';

describe('FormField', () => {
  it('menghubungkan label ke kontrol dan menampilkan error', () => {
    render(
      <FormField id='nama' label='Nama Barang' error='Wajib diisi'>
        <Input id='nama' aria-describedby='nama-error' invalid />
      </FormField>
    );
    expect(screen.getByLabelText('Nama Barang')).toHaveAccessibleDescription(
      'Wajib diisi'
    );
  });

  it('fullWidth membentang penuh', () => {
    const { container } = render(
      <FormField id='ket' label='Keterangan' fullWidth>
        <Input id='ket' />
      </FormField>
    );
    expect(container.firstChild).toHaveClass('md:col-span-full');
  });
});

describe('StatCard', () => {
  it('menampilkan label, nilai, dan hint', () => {
    render(<StatCard label='Disetujui' value={5} hint='Pengajuan disetujui' />);
    expect(screen.getByText('Disetujui')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('Pengajuan disetujui')).toBeInTheDocument();
  });
});

describe('KeyValueGrid', () => {
  it('merender pasangan label/nilai sebagai definition list', () => {
    render(
      <KeyValueGrid
        variant='bordered'
        items={[
          { label: 'Cabang', value: 'Bandung' },
          { label: 'Periode', value: 'November 2026' },
        ]}
      />
    );
    expect(screen.getAllByRole('term')).toHaveLength(2);
    expect(screen.getByText('Bandung')).toBeInTheDocument();
  });
});

describe('SimpleList, Notice, SearchInput', () => {
  it('SimpleList merender setiap item', () => {
    render(
      <SimpleList
        items={[
          { title: 'Cabang Bandung', trailing: 'Aktif' },
          { title: 'Cabang Garut', trailing: 'Aktif' },
        ]}
      />
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('Notice merender isi', () => {
    render(<Notice>Catatan penting</Notice>);
    expect(screen.getByText('Catatan penting')).toBeInTheDocument();
  });

  it('SearchInput memakai placeholder sebagai label aksesibel', () => {
    render(<SearchInput placeholder='Cari pengajuan...' />);
    expect(
      screen.getByRole('searchbox', { name: 'Cari pengajuan...' })
    ).toBeInTheDocument();
  });
});
