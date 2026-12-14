'use client';

import { useEffect, useState } from 'react';
import { DAILY_TIMETABLE } from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';

export function TimerView() {
  const { state, addMinutesToDay } = useProgress();
  const [blockIndex, setBlockIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(DAILY_TIMETABLE[0].minutes * 60);
  const [running, setRunning] = useState(false);
  const [completedBlocks, setCompletedBlocks] = useState<string[]>([]);

  const activeBlock = DAILY_TIMETABLE[blockIndex];
  const totalSeconds = activeBlock.minutes * 60;
  const pct = totalSeconds > 0 ? (secondsLeft / totalSeconds) * 100 : 0;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          addMinutesToDay(state.currentDay, activeBlock.minutes);
          setCompletedBlocks((c) =>
            c.includes(activeBlock.id) ? c : [...c, activeBlock.id]
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, activeBlock, addMinutesToDay, state.currentDay]);

  const selectBlock = (idx: number) => {
    setRunning(false);
    setBlockIndex(idx);
    setSecondsLeft(DAILY_TIMETABLE[idx].minutes * 60);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="space-y-8">
      <div className="border-b border-[#e6e2d8] pb-5">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#141413]">
          120-Minute Study Timer
        </h2>
        <p className="mt-1 text-sm text-[#6b6a65]">
          Structured 6-block daily timetable. Completed blocks log directly to Day{' '}
          {state.currentDay}.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Timer Ring Stage */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#e6e2d8] bg-white p-8 text-center lg:col-span-3">
          <span className="tabular-nums text-xs font-semibold uppercase tracking-wider text-blue-800">
            Block {blockIndex + 1} of {DAILY_TIMETABLE.length} · {activeBlock.minutes} min
          </span>
          <h3 className="mt-2 font-serif text-xl font-bold text-[#141413]">
            {activeBlock.label}
          </h3>
          <p className="mt-1 max-w-md text-xs text-[#6b6a65]">
            {activeBlock.description}
          </p>

          <div className="relative my-8 flex h-48 w-48 items-center justify-center">
            <svg className="h-48 w-48 -rotate-90" viewBox="0 0 192 192">
              <circle
                cx="96"
                cy="96"
                r={radius}
                fill="none"
                stroke="#f7f5f0"
                strokeWidth="8"
              />
              <circle
                cx="96"
                cy="96"
                r={radius}
                fill="none"
                stroke="#1e40af"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
            </svg>
            <span className="tabular-nums absolute font-mono text-4xl font-bold tracking-tight text-[#141413]">
              {formatted}
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setRunning((r) => !r)}
              className="rounded-lg bg-blue-800 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
            >
              {running ? 'Pause' : 'Start Block'}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(activeBlock.minutes * 60);
              }}
              className="rounded-lg border border-[#e6e2d8] px-4 py-2 text-sm font-medium text-[#141413] transition-colors hover:bg-[#f7f5f0]"
            >
              Reset
            </button>
            <button
              onClick={() => {
                addMinutesToDay(state.currentDay, activeBlock.minutes);
                setCompletedBlocks((c) =>
                  c.includes(activeBlock.id) ? c : [...c, activeBlock.id]
                );
                if (blockIndex < DAILY_TIMETABLE.length - 1) {
                  selectBlock(blockIndex + 1);
                }
              }}
              className="rounded-lg border border-[#e6e2d8] bg-[#f7f5f0] px-4 py-2 text-sm font-medium text-[#141413] transition-colors hover:border-blue-800"
            >
              Complete &amp; Log {activeBlock.minutes}m
            </button>
          </div>
        </div>

        {/* 6-Block Selector */}
        <div className="overflow-hidden rounded-xl border border-[#e6e2d8] bg-white lg:col-span-2">
          <div className="border-b border-[#e6e2d8] px-4 py-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6b6a65]">
              Daily Timetable (120m)
            </h4>
          </div>
          <div className="divide-y divide-[#e6e2d8]">
            {DAILY_TIMETABLE.map((block, idx) => {
              const isActive = idx === blockIndex;
              const isDone = completedBlocks.includes(block.id);
              return (
                <button
                  key={block.id}
                  onClick={() => selectBlock(idx)}
                  className={`flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors ${
                    isActive
                      ? 'bg-[#f7f5f0] font-semibold text-blue-800'
                      : 'hover:bg-[#f7f5f0]/60'
                  }`}
                >
                  <div>
                    <p className="text-sm text-[#141413]">{block.label}</p>
                    <p className="tabular-nums text-xs text-[#6b6a65]">
                      {block.minutes} min
                    </p>
                  </div>
                  {isDone && (
                    <span className="text-xs font-semibold text-blue-800">
                      Done
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
