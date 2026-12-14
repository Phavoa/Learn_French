'use client';

import { ProgressStatus } from '@/data/curriculum';

const STATUS_STYLES: Record<ProgressStatus, string> = {
  'Not started': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
  Introduced: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  Practising: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  Developing: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Mastered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'Requires revision': 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
};

export function StatusBadge({ status }: { status: ProgressStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
