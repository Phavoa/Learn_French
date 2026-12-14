'use client';

import {
  CURRICULUM_DAYS,
  LESSON_TEMPLATE_STEPS,
  ProgressStatus,
  STATUS_OPTIONS,
} from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';

interface DayModalProps {
  dayNumber: number | null;
  onClose: () => void;
}

export function DayModal({ dayNumber, onClose }: DayModalProps) {
  const { state, updateDay, setCurrentDay } = useProgress();

  if (dayNumber === null) return null;

  const lesson = CURRICULUM_DAYS.find((d) => d.day === dayNumber);
  if (!lesson) return null;

  const progress = state.days[dayNumber] ?? {
    status: 'Not started' as ProgressStatus,
    minutesSpent: 0,
    notes: '',
    completedSteps: [],
  };

  const toggleStep = (idx: number) => {
    const exists = progress.completedSteps.includes(idx);
    const next = exists
      ? progress.completedSteps.filter((i) => i !== idx)
      : [...progress.completedSteps, idx];
    updateDay(dayNumber, { completedSteps: next });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                {lesson.cefr}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lesson.stageTitle} · Month {lesson.month} · Week {lesson.week}
              </span>
            </div>
            <h2 className="mt-1.5 font-serif text-xl font-bold text-slate-900 dark:text-white">
              Day {lesson.day}: {lesson.title}
            </h2>
            {lesson.grammarFocus && (
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Grammar focus: <span className="font-medium">{lesson.grammarFocus}</span>
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Status
            </label>
            <select
              value={progress.status}
              onChange={(e) =>
                updateDay(dayNumber, { status: e.target.value as ProgressStatus })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Internal Score (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              placeholder="e.g. 85"
              value={progress.score ?? ''}
              onChange={(e) =>
                updateDay(dayNumber, {
                  score: e.target.value === '' ? undefined : Number(e.target.value),
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Minutes Logged
            </label>
            <input
              type="number"
              min={0}
              step={5}
              value={progress.minutesSpent}
              onChange={(e) =>
                updateDay(dayNumber, { minutesSpent: Number(e.target.value) || 0 })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              12-Step Daily Lesson Template ({progress.completedSteps.length}/12)
            </h3>
            <button
              onClick={() => {
                setCurrentDay(dayNumber);
                onClose();
              }}
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Set as Current Day
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {LESSON_TEMPLATE_STEPS.map((step, idx) => {
              const checked = progress.completedSteps.includes(idx);
              return (
                <label
                  key={step}
                  className={`flex cursor-pointer items-start gap-2 rounded-lg border p-2 text-xs transition ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'border-slate-200 bg-slate-50/50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStep(idx)}
                    className="mt-0.5 accent-emerald-600"
                  />
                  <span>{step}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Lesson Notes &amp; Weaknesses to Revisit
          </label>
          <textarea
            rows={3}
            placeholder="Record vocabulary, grammar notes, or mistakes from this lesson..."
            value={progress.notes}
            onChange={(e) => updateDay(dayNumber, { notes: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
      </div>
    </div>
  );
}
