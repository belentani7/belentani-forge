import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility to merge class names with Tailwind conflict resolution
 * Usage: cn('base-classes', condition && 'conditional-classes', 'more-classes')
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}