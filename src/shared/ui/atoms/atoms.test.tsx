import { render, screen } from '@testing-library/react';
import {
  Badge,
  Button,
  ButtonLink,
  Input,
  Label,
  Select,
  Textarea,
  TextLink,
} from '.';

describe('Button', () => {
  it('merender button type=button secara default', () => {
    render(<Button>Simpan Draft</Button>);
    const button = screen.getByRole('button', { name: 'Simpan Draft' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('btn', 'bg-primary');
  });

  it('menerapkan variant dan fullWidth', () => {
    render(
      <Button variant='reject' fullWidth>
        Tolak
      </Button>
    );
    expect(screen.getByRole('button', { name: 'Tolak' })).toHaveClass(
      'bg-status-revision',
      'w-full'
    );
  });

  it('ButtonLink merender tautan', () => {
    render(<ButtonLink href='/pengajuan'>Buat Pengajuan</ButtonLink>);
    expect(
      screen.getByRole('link', { name: 'Buat Pengajuan' })
    ).toHaveAttribute('href', '/pengajuan');
  });
});

describe('Select', () => {
  const options = [
    { value: 'atk', label: 'ATK' },
    { value: 'aset', label: 'Aset' },
  ];

  it('terhubung dengan label dan merender semua opsi', () => {
    render(
      <>
        <Label htmlFor='kategori'>Kategori Barang</Label>
        <Select id='kategori' options={options} defaultValue='aset' />
      </>
    );
    const select = screen.getByLabelText('Kategori Barang');
    expect(select).toHaveClass('select');
    expect(select).toHaveValue('aset');
    expect(screen.getAllByRole('option')).toHaveLength(2);
  });

  it('menandai aria-invalid saat invalid', () => {
    render(<Select aria-label='Satuan' options={options} invalid />);
    expect(screen.getByLabelText('Satuan')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });
});

describe('Input & Textarea', () => {
  it('Input tanpa error tidak memiliki aria-invalid', () => {
    render(<Input aria-label='Nama Barang' />);
    expect(screen.getByLabelText('Nama Barang')).not.toHaveAttribute(
      'aria-invalid'
    );
  });

  it('Input ukuran qty memakai lebar 75px', () => {
    render(<Input aria-label='Jumlah' size='qty' defaultValue='6' />);
    expect(screen.getByLabelText('Jumlah')).toHaveClass('w-[75px]');
  });

  it('Textarea meneruskan rows dan invalid', () => {
    render(<Textarea aria-label='Catatan' rows={3} invalid />);
    const textarea = screen.getByLabelText('Catatan');
    expect(textarea).toHaveAttribute('rows', '3');
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
  });
});

describe('Badge & TextLink', () => {
  it('Badge memakai warna sesuai tone', () => {
    render(<Badge tone='approved'>Disetujui</Badge>);
    expect(screen.getByText('Disetujui')).toHaveClass('bg-status-approved');
  });

  it('TextLink merender tautan', () => {
    render(<TextLink href='/persetujuan'>Lihat semua →</TextLink>);
    expect(screen.getByRole('link', { name: 'Lihat semua →' })).toHaveAttribute(
      'href',
      '/persetujuan'
    );
  });
});
