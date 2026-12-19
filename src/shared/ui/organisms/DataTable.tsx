import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  /** Default: nilai `row[key]`. */
  cell?: (row: T, index: number) => ReactNode;
}

interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string;
  emptyMessage?: string;
  className?: string;
}

function defaultCell<T>(row: T, key: string): ReactNode {
  const value = (row as Record<string, unknown>)[key];
  return typeof value === 'string' || typeof value === 'number' ? value : null;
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
      <table className='table rounded-none text-left text-caption whitespace-nowrap'>
        <thead>
          <tr className='border-b-0'>
            {columns.map((column) => (
              <th
                key={column.key}
                scope='col'
                className='bg-surface-soft px-[11px] py-3 text-tiny font-bold text-table-head'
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
