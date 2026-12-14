'use client';

import { useState } from 'react';
import { CURRICULUM_DAYS } from '@/data/curriculum';
import { MistakeEntry, useProgress } from '@/context/ProgressContext';

export function JournalView() {
  const {
    state,
    addMistake,
    toggleMistakeResolved,
    deleteMistake,
    addJournalEntry,
  } = useProgress();

  const [category, setCategory] = useState<MistakeEntry['category']>('Grammar');
  const [mistake, setMistake] = useState('');
  const [correction, setCorrection] = useState('');

  const [reflection, setReflection] = useState('');
  const [speakingDone, setSpeakingDone] = useState(true);
  const [copied, setCopied] = useState(false);

  const currentLesson =
    CURRICULUM_DAYS.find((d) => d.day === state.currentDay) ?? CURRICULUM_DAYS[0];

  const handleAddMistake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mistake.trim() || !correction.trim()) return;
    addMistake({
      day: state.currentDay,
      category,
      mistake: mistake.trim(),
      correction: correction.trim(),
    });
    setMistake('');
    setCorrection('');
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflection.trim()) return;
    addJournalEntry({
      day: state.currentDay,
      reflection: reflection.trim(),
      speakingDone,
    });
    setReflection('');
  };

  const continuitySummary = `MON FRANÇAIS — CONTINUITY SUMMARY
- Current programme day: Day ${currentLesson.day}
- Week & Month: Week ${currentLesson.week}, Month ${currentLesson.month} (${currentLesson.cefr})
- Current lesson: ${currentLesson.title}
- Status: ${state.days[currentLesson.day]?.status ?? 'Not started'}
- Open mistakes to revise: ${
    state.mistakes
      .filter((m) => !m.resolved)
      .slice(0, 5)
      .map((m) => `[${m.category}] ${m.mistake} → ${m.correction}`)
      .join('; ') || 'None logged'
  }
- Next lesson: Day ${Math.min(365, currentLesson.day + 1)}`;

  const copySummary = async () => {
    await navigator.clipboard.writeText(continuitySummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
          Journal, Mistake Log &amp; Continuity
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Track recurring mistakes, daily reflections, and export a Continuity Summary for AI tutoring sessions.
        </p>
      </div>

      {/* Continuity Summary */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 dark:border-blue-900/50 dark:bg-blue-950/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold text-blue-900 dark:text-blue-200">
            Part IX — Continuity Summary (for new AI sessions)
          </h3>
          <button
            onClick={copySummary}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {copied ? 'Copied' : 'Copy Summary'}
          </button>
        </div>
        <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-white/80 p-3.5 text-xs text-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
          {continuitySummary}
        </pre>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Mistake Log */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Mistake Log ({state.mistakes.filter((m) => !m.resolved).length} open)
          </h3>
          <form onSubmit={handleAddMistake} className="space-y-2.5">
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as MistakeEntry['category'])
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              {['Grammar', 'Vocabulary', 'Pronunciation', 'Listening', 'Writing', 'Speaking'].map(
                (c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                )
              )}
            </select>
            <input
              required
              value={mistake}
              onChange={(e) => setMistake(e.target.value)}
              placeholder="What went wrong? (e.g. Je suis 25 ans)"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              required
              value={correction}
              onChange={(e) => setCorrection(e.target.value)}
              placeholder="Correction (e.g. J’ai 25 ans)"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
            >
              + Log Mistake
            </button>
          </form>

          <div className="space-y-2 pt-2">
            {state.mistakes.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl border p-3 text-sm ${
                  m.resolved
                    ? 'border-emerald-200 bg-emerald-50/40 opacity-70 dark:border-emerald-900 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Day {m.day} · {m.category}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleMistakeResolved(m.id)}
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      {m.resolved ? 'Reopen' : 'Mark Resolved'}
                    </button>
                    <button
                      onClick={() => deleteMistake(m.id)}
                      className="text-rose-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="mt-1 line-through text-rose-600 dark:text-rose-400">
                  {m.mistake}
                </p>
                <p className="font-medium text-emerald-700 dark:text-emerald-400">
                  → {m.correction}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Journal */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Daily Learning Journal
          </h3>
          <form onSubmit={handleAddJournal} className="space-y-2.5">
            <textarea
              required
              rows={3}
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="What did you practise today? What felt easy or difficult?"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={speakingDone}
                onChange={(e) => setSpeakingDone(e.target.checked)}
                className="accent-blue-600"
              />
              Compulsory daily speaking completed
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Journal Entry
            </button>
          </form>

          <div className="space-y-2 pt-2">
            {state.journal.map((j) => (
              <div
                key={j.id}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-sm dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex justify-between text-xs text-slate-500">
                  <span>
                    Day {j.day} · {j.date}
                  </span>
                  <span>{j.speakingDone ? 'Speaking completed' : 'No speaking'}</span>
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-200">
                  {j.reflection}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
