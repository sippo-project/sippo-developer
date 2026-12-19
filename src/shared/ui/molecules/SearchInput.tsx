import { Input } from '../atoms';
import type { InputProps } from '../atoms';

interface SearchInputProps extends Omit<InputProps, 'size' | 'type'> {
  placeholder: string;
}

export function SearchInput({ placeholder, ...props }: SearchInputProps) {
  return (
    <Input
      type='search'
      size='search'
      aria-label={placeholder}
      placeholder={placeholder}
      {...props}
    />
  );
}
