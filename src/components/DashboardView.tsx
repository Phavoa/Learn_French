'use client';

import {
  CURRICULUM_DAYS,
  GRAMMAR_CHECKLIST,
  SEVEN_DAY_CYCLE,
  VOCAB_TOPICS,
} from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';
import { StatusBadge } from './StatusBadge';

interface DashboardViewProps {
  onOpenDay: (day: number) => void;
  onNavigate: (view: string) => void;
}

export function DashboardView({ onOpenDay, onNavigate }: DashboardViewProps) {
  const { state } = useProgress();

  const currentLesson =
    CURRICULUM_DAYS.find((d) => d.day === state.currentDay) ?? CURRICULUM_DAYS[0];
  const currentProgress = state.days[state.currentDay] ?? {
    status: 'Not started',
    minutesSpent: 0,
    notes: '',
    completedSteps: [],
  };

  const stepsDone = currentProgress.completedSteps.length;
  const stepPct = Math.round((stepsDone / 12) * 100);
  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (stepPct / 100) * ringCircumference;

  const totalMinutes = Object.values(state.days).reduce(
    (sum, d) => sum + (d.minutesSpent || 0),
    0
  );
  const totalHours = (totalMinutes / 60).toFixed(1);

  const completedDays = Object.values(state.days).filter(
    (d) => d.status === 'Mastered' || d.status === 'Developing'
  ).length;

  const masteredGrammar = GRAMMAR_CHECKLIST.filter(
    (g) => state.grammarStatus[g.id] === 'Mastered'
  ).length;
  const masteredVocab = VOCAB_TOPICS.filter(
    (v) => state.vocabTopicStatus[v.id] === 'Mastered'
  ).length;

  const cefrLevels = ['A1', 'A2', 'B1', 'B2'] as const;
  const cefrStats = cefrLevels.map((lvl) => {
    const days = CURRICULUM_DAYS.filter((d) => d.cefr === lvl);
    const done = days.filter((d) => {
      const st = state.days[d.day]?.status;
      return st === 'Mastered' || st === 'Developing';
    }).length;
    return {
      lvl,
      total: days.length,
      done,
      pct: days.length ? Math.round((done / days.length) * 100) : 0,
    };
  });

  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todayCycle =
    SEVEN_DAY_CYCLE.find((c) => c.day === todayName) ?? SEVEN_DAY_CYCLE[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-800">
            Today · {todayCycle.day}
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#141413]">
            Tableau de bord
          </h2>
          <p className="mt-1 text-sm text-[#6b6a65]">
            365-Day Master French Curriculum · A0 to B2 · TEF/TCF Canada
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('timer')}
            className="rounded-lg border border-[#e6e2d8] bg-white px-4 py-2 text-sm font-medium text-[#141413] transition-colors hover:bg-[#f7f5f0]"
          >
            Start 120m Timer
          </button>
          <button
            onClick={() => onOpenDay(state.currentDay)}
            className="rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
          >
            Open Day {state.currentDay}
          </button>
        </div>
      </div>

      {/* Asymmetrical 2-Column Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's Session Hero */}
        <div className="flex flex-col justify-between rounded-xl border border-[#e6e2d8] bg-white p-6 lg:col-span-2">
          <div className="flex items-start justify-between gap-6">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="tabular-nums text-xs font-semibold uppercase tracking-wider text-[#6b6a65]">
                  Day {currentLesson.day} · {currentLesson.cefr} · Week {currentLesson.week}
                </span>
                <StatusBadge status={currentProgress.status} />
              </div>

              <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#141413]">
                {currentLesson.title}
              </h3>
              <p className="mt-1 text-xs text-[#6b6a65]">
                {currentLesson.stageTitle} · {currentLesson.weekTitle}
              </p>
            </div>

            {/* 12-Step Progress Ring */}
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  fill="none"
                  stroke="#f7f5f0"
                  strokeWidth="5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  fill="none"
                  stroke="#1e40af"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="tabular-nums absolute text-xs font-bold text-[#141413]">
                {stepsDone}/12
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-[#e6e2d8] bg-[#f7f5f0] p-4">
            <p className="text-xs font-semibold text-[#141413]">
              {todayCycle.day} Focus
            </p>
            <p className="mt-0.5 text-sm text-[#6b6a65]">{todayCycle.role}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#e6e2d8] pt-4">
            <button
              onClick={() => onOpenDay(currentLesson.day)}
              className="rounded-lg bg-blue-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900"
            >
              Open 12-Step Lesson
            </button>
            <button
              onClick={() => onNavigate('syllabus')}
              className="rounded-lg border border-[#e6e2d8] px-3.5 py-2 text-xs font-medium text-[#141413] transition-colors hover:bg-[#f7f5f0]"
            >
              View 365-Day Syllabus
            </button>
            <span className="ml-auto tabular-nums text-xs text-[#6b6a65]">
              {currentProgress.minutesSpent}m logged today
            </span>
          </div>
        </div>

        {/* CEFR Progression */}
        <div className="rounded-xl border border-[#e6e2d8] bg-white p-6">
          <h3 className="text-sm font-semibold text-[#141413]">
            CEFR Progression
          </h3>
          <p className="mt-0.5 text-xs text-[#6b6a65]">
            Developing or Mastered days
          </p>

          <div className="mt-5 space-y-4">
            {cefrStats.map((item) => (
              <div key={item.lvl}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#141413]">
                    Level {item.lvl}
                  </span>
                  <span className="tabular-nums text-[#6b6a65]">
                    {item.done} / {item.total} ({item.pct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#f7f5f0]">
                  <div
                    className="h-full rounded-full bg-blue-800 transition-all duration-300"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 365-Day Year-at-a-Glance Heatmap */}
      <div className="rounded-xl border border-[#e6e2d8] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#141413]">
              365-Day Year-at-a-Glance
            </h3>
            <p className="mt-0.5 text-xs text-[#6b6a65]">
              Click any day to open its 12-step lesson workspace
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#6b6a65]">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#f7f5f0] border border-[#e6e2d8]" />
              Not started
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-blue-300" />
              In progress
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-blue-800" />
              Mastered
            </span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1">
          {CURRICULUM_DAYS.map((d) => {
            const st = state.days[d.day]?.status ?? 'Not started';
            const isCurrent = d.day === state.currentDay;
            let color = 'bg-[#f7f5f0] border border-[#e6e2d8] hover:border-blue-800';
            if (st === 'Mastered') color = 'bg-blue-800 hover:bg-blue-900';
            else if (st === 'Developing' || st === 'Practising' || st === 'Introduced')
              color = 'bg-blue-300 hover:bg-blue-400';
            else if (st === 'Requires revision')
              color = 'bg-rose-400 hover:bg-rose-500';

            return (
              <button
                key={d.day}
                onClick={() => onOpenDay(d.day)}
                title={`Day ${d.day}: ${d.title} (${st})`}
                className={`h-3 w-3 rounded-[2px] transition-transform hover:scale-125 ${color} ${
                  isCurrent ? 'ring-2 ring-blue-800 ring-offset-1' : ''
                }`}
                aria-label={`Day ${d.day}: ${d.title}`}
              />
            );
          })}
        </div>
      </div>

      {/* Compact Metric Strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#e6e2d8] bg-white p-4">
          <p className="text-xs font-medium text-[#6b6a65]">Programme Day</p>
          <p className="tabular-nums mt-1.5 text-2xl font-bold text-[#141413]">
            {state.currentDay}
            <span className="text-sm font-normal text-[#6b6a65]"> / 365</span>
          </p>
        </div>

        <div className="rounded-xl border border-[#e6e2d8] bg-white p-4">
          <p className="text-xs font-medium text-[#6b6a65]">Hours Logged</p>
          <p className="tabular-nums mt-1.5 text-2xl font-bold text-[#141413]">
            {totalHours}h
            <span className="text-sm font-normal text-[#6b6a65]"> / 730h</span>
          </p>
        </div>

        <div className="rounded-xl border border-[#e6e2d8] bg-white p-4">
          <p className="text-xs font-medium text-[#6b6a65]">Grammar Mastered</p>
          <p className="tabular-nums mt-1.5 text-2xl font-bold text-[#141413]">
            {masteredGrammar}
            <span className="text-sm font-normal text-[#6b6a65]">
              {' '}
              / {GRAMMAR_CHECKLIST.length}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-[#e6e2d8] bg-white p-4">
          <p className="text-xs font-medium text-[#6b6a65]">Days Completed</p>
          <p className="tabular-nums mt-1.5 text-2xl font-bold text-[#141413]">
            {completedDays}
            <span className="text-sm font-normal text-[#6b6a65]">
              {' '}
              · {masteredVocab}/{VOCAB_TOPICS.length} vocab
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
