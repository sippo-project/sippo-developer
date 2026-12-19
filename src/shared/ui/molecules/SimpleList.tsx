import type { ReactNode } from 'react';

export interface SimpleListItem {
  title: string;
  trailing: ReactNode;
}

export function SimpleList({ items }: { items: readonly SimpleListItem[] }) {
  return (
    <ul className='grid'>
      {items.map((item) => (
        <li
          key={item.title}
          className='flex items-center justify-between gap-3 border-b border-line-soft px-0.5 py-3 text-caption last:border-b-0'
        >
          <b>{item.title}</b>
          {item.trailing}
        </li>
      ))}
    </ul>
  );
}
