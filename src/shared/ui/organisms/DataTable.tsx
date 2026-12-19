import { cn } from '@/shared/lib/cn';
import { Badge } from '../atoms';
import type { BadgeTone } from '../atoms';
import type { ReactNode } from 'react';

/** Nilai sel status; dirender sebagai Badge oleh sel default. */
export interface StatusValue {
  tone: BadgeTone;
  label: string;
}

export interface DataTableColumn<T> {
  key: string;
  header: string;
  /** Default: `row[key]` (string/number, atau StatusValue → Badge). */
  cell?: (row: T, index: number) => ReactNode;
}

interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string;
  emptyMessage?: string;
  className?: string;
}

function isStatusValue(value: unknown): value is StatusValue {
  return (
    typeof value === 'object' &&
    value !== null &&
    'tone' in value &&
    'label' in value
  );
}

function defaultCell<T>(row: T, key: string): ReactNode {
  const value = (row as Record<string, unknown>)[key];
  if (typeof value === 'string' || typeof value === 'number') return value;
  if (isStatusValue(value)) {
    return <Badge tone={value.tone}>{value.label}</Badge>;
  }
  return null;
}

/** Tabel data berbasis komponen `table` daisyUI (.table-wrap table). */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  emptyMessage = 'Belum ada data.',
  className,
}: DataTableProps<T>) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className='table border-collapse rounded-none text-left text-caption whitespace-nowrap'>
        <thead>
          <tr className='border-b-0'>
            {columns.map((column) => (
              <th
                key={column.key}
                scope='col'
                className='border-b-0 bg-surface-soft px-[11px] py-3 text-tiny font-bold text-table-head'
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr className='border-b-0'>
              <td
                colSpan={columns.length}
                className='px-[11px] py-3.5 text-center text-muted'
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr
                key={getRowKey(row, index)}
                className='border-b-0 [&:last-child>td]:border-b-0'
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className='border-b border-line-soft px-[11px] py-3.5 text-body'
                  >
                    {column.cell
                      ? column.cell(row, index)
                      : defaultCell(row, column.key)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
