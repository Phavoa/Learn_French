'use client';

import {
  CEFR_STAGES,
  DAILY_TIMETABLE,
  SEVEN_DAY_CYCLE,
} from '@/data/curriculum';

export function GuideView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
          Programme Guide &amp; Rules
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Authoritative reference for the MON FRANÇAIS 365-day, 730-hour curriculum.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            1. Five Learning Principles
          </h3>
          <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>Learn concepts in a logical order, from simple to complex.</li>
            <li>Develop all four language skills throughout the programme.</li>
            <li>Use new vocabulary and grammar actively, rather than only memorising them.</li>
            <li>Revisit previous material through spaced revision.</li>
            <li>Assess practical communication ability, not just exercise completion.</li>
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            2. CEFR Progression
          </h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800">
                  <th className="py-2">Stage</th>
                  <th className="py-2">Period</th>
                  <th className="py-2">Target</th>
                </tr>
              </thead>
              <tbody>
                {CEFR_STAGES.map((s) => (
                  <tr
                    key={s.stage}
                    className="border-b border-slate-100 dark:border-slate-800/60"
                  >
                    <td className="py-2 font-medium">{s.stage}</td>
                    <td className="py-2 text-slate-500">{s.period}</td>
                    <td className="py-2 text-blue-600 dark:text-blue-400">{s.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            3. Standard 120-Minute Daily Timetable
          </h3>
          <div className="mt-3 space-y-2">
            {DAILY_TIMETABLE.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60"
              >
                <span>{b.label}</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {b.minutes} min
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Speaking is compulsory every day—reading aloud, repeating audio, and answering basic questions all count at the start.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            4. Seven-Day Learning Cycle
          </h3>
          <div className="mt-3 space-y-2">
            {SEVEN_DAY_CYCLE.map((c) => (
              <div
                key={c.day}
                className="flex items-start justify-between gap-4 rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60"
              >
                <span className="font-semibold">{c.day}</span>
                <span className="text-right text-slate-600 dark:text-slate-300">
                  {c.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            5. Resource Strategy &amp; Canadian French
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>
              <strong>Primary:</strong> TV5MONDE (Première classe → A1 → A2 → B1 → B2).
            </li>
            <li>
              <strong>Listening:</strong> RFI Français facile, InnerFrench (intermediate+), native interviews.
            </li>
            <li>
              <strong>Canadian French (from Month 9):</strong> Québec French interviews &amp; expressions for comprehension without replacing Standard Metropolitan French.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            6. Mastery Thresholds &amp; TEF/TCF Canada
          </h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
              <span>Mastered</span>
              <span className="font-bold">85–100%</span>
            </div>
            <div className="flex justify-between rounded-lg bg-amber-50 px-3 py-2 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
              <span>Developing</span>
              <span className="font-bold">70–84%</span>
            </div>
            <div className="flex justify-between rounded-lg bg-rose-50 px-3 py-2 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300">
              <span>Needs revision</span>
              <span className="font-bold">Below 70%</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            By Month 8, select TEF Canada or TCF Canada. From Month 9 onward, integrate timed exam tasks and full mock exams.
          </p>
        </div>
      </div>
    </div>
  );
}
