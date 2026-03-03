import type { ColSpan } from '@platform/config';

/**
 * Static map from numeric span → Tailwind col-span-* class.
 *
 * WHY: Tailwind purges dynamic class strings like `col-span-${n}`.
 * By using a static map with literal strings, the purger sees all
 * 12 classes at build time and retains them in the output bundle.
 *
 * Never replace this with template literals.
 */
export const colSpanMap: Record<ColSpan, string> = {
  1:  'col-span-1',
  2:  'col-span-2',
  3:  'col-span-3',
  4:  'col-span-4',
  5:  'col-span-5',
  6:  'col-span-6',
  7:  'col-span-7',
  8:  'col-span-8',
  9:  'col-span-9',
  10: 'col-span-10',
  11: 'col-span-11',
  12: 'col-span-12',
};
