import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Ukuran teks kustom dari `@theme` (globals.css). Tanpa daftar ini
 * tailwind-merge menganggap `text-tiny` sebagai warna dan membuangnya saat
 * digabung dengan `text-primary`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['micro', 'tiny', 'caption', 'title', 'heading', 'display'],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
