'use client';

import { useMemo, useState } from 'react';
import {
  CURRICULUM_DAYS,
  CefrLevel,
  ProgressStatus,
  STATUS_OPTIONS,
} from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';
import { StatusBadge } from './StatusBadge';

export function SyllabusView({ onOpenDay }: { onOpenDay: (day: number) => void }) {
  const { state } = useProgress();
  const [search, setSearch] = useState('');
  const [cefrFilter, setCefrFilter] = useState<'ALL' | CefrLevel>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ProgressStatus>('ALL');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CURRICULUM_DAYS.filter((d) => {
      if (cefrFilter !== 'ALL' && d.cefr !== cefrFilter) return false;
      const st = state.days[d.day]?.status ?? 'Not started';
      if (statusFilter !== 'ALL' && st !== statusFilter) return false;
      if (
        q &&
        !d.title.toLowerCase().includes(q) &&
        !d.weekTitle.toLowerCase().includes(q) &&
        !String(d.day).includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, cefrFilter, statusFilter, state.days]);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#e6e2d8] pb-5">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#141413]">
          365-Day Syllabus
        </h2>
        <p className="mt-1 text-sm text-[#6b6a65]">
          Select any day to open its 12-step lesson workspace, log minutes, or update mastery status.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by day, week, or topic..."
          className="w-full max-w-xs rounded-lg border border-[#e6e2d8] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#6b6a65] focus:border-blue-800 focus:outline-none"
        />
        <select
          value={cefrFilter}
          onChange={(e) => setCefrFilter(e.target.value as 'ALL' | CefrLevel)}
          className="rounded-lg border border-[#e6e2d8] bg-white px-3 py-2 text-sm text-[#141413] focus:border-blue-800 focus:outline-none"
        >
          <option value="ALL">All Levels</option>
          <option value="A1">A1 (Days 1–60)</option>
          <option value="A2">A2 (Days 61–150)</option>
          <option value="B1">B1 (Days 151–240)</option>
          <option value="B2">B2 (Days 241–365)</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'ALL' | ProgressStatus)}
          className="rounded-lg border border-[#e6e2d8] bg-white px-3 py-2 text-sm text-[#141413] focus:border-blue-800 focus:outline-none"
        >
          <option value="ALL">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span className="ml-auto tabular-nums text-xs text-[#6b6a65]">
          {filtered.length} / {CURRICULUM_DAYS.length} days
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#e6e2d8] bg-white">
        <div className="divide-y divide-[#e6e2d8]">
          {filtered.map((lesson) => {
            const prog = state.days[lesson.day];
            const status: ProgressStatus = prog?.status ?? 'Not started';
            const isCurrent = state.currentDay === lesson.day;

            return (
              <button
                key={lesson.day}
                onClick={() => onOpenDay(lesson.day)}
                className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors duration-150 hover:bg-[#f7f5f0] ${
                  isCurrent ? 'bg-blue-50/50' : ''
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="tabular-nums w-16 shrink-0 text-xs font-semibold text-[#6b6a65]">
                    Day {String(lesson.day).padStart(3, '0')}
                  </span>
                  <span className="w-8 shrink-0 text-xs font-semibold text-blue-800">
                    {lesson.cefr}
                  </span>
                  <span className="truncate text-sm font-medium text-[#141413]">
                    {lesson.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="hidden tabular-nums text-xs text-[#6b6a65] sm:inline">
                    M{lesson.month} · W{lesson.week}
                  </span>
                  {prog?.minutesSpent ? (
                    <span className="tabular-nums text-xs text-[#6b6a65]">
                      {prog.minutesSpent}m
                    </span>
                  ) : null}
                  <StatusBadge status={status} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
