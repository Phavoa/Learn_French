'use client';

import { useEffect, useMemo, useState } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { CURRICULUM_DAYS } from '@/data/curriculum';
import { DashboardView } from '@/components/DashboardView';
import { SyllabusView } from '@/components/SyllabusView';
import { ChecklistsView } from '@/components/ChecklistsView';
import { TimerView } from '@/components/TimerView';
import { VocabView } from '@/components/VocabView';
import { JournalView } from '@/components/JournalView';
import { GuideView } from '@/components/GuideView';
import { DayModal } from '@/components/DayModal';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'timer', label: 'Timer' },
  { id: 'vocab', label: 'Vocab' },
  { id: 'checklists', label: 'Checklists' },
  { id: 'journal', label: 'Journal' },
  { id: 'guide', label: 'Guide' },
];

export default function HomePage() {
  const { state, hydrated, exportJson, importJson } = useProgress();
  const [view, setView] = useState('dashboard');
  const [modalDay, setModalDay] = useState<number | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const cmdResults = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return CURRICULUM_DAYS.slice(0, 8);
    return CURRICULUM_DAYS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        String(d.day).includes(q) ||
        d.cefr.toLowerCase() === q
    ).slice(0, 8);
  }, [cmdQuery]);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await importJson(file);
    e.target.value = '';
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f5f0] text-sm text-[#6b6a65]">
        Loading MON FRANÇAIS...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#141413]">
      {/* Sleek 56px Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#e6e2d8] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setView('dashboard')}
              className="font-serif text-base font-bold tracking-tight text-[#141413]"
            >
              MON FRANÇAIS
            </button>

            <nav className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setView(item.id)}
                    className={`rounded-lg px-3 py-1.5 text-sm transition-colors duration-150 ${
                      active
                        ? 'bg-[#f7f5f0] font-semibold text-blue-800'
                        : 'font-medium text-[#6b6a65] hover:bg-[#f7f5f0]/70 hover:text-[#141413]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-[#e6e2d8] bg-[#f7f5f0] px-2.5 py-1 text-xs text-[#6b6a65] transition-colors hover:border-blue-800 hover:text-[#141413] sm:inline-flex"
            >
              <span>Quick Jump</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#6b6a65] border border-[#e6e2d8]">
                Ctrl+K
              </kbd>
            </button>
            <span className="tabular-nums rounded-lg bg-[#f7f5f0] px-2.5 py-1 text-xs font-semibold text-[#141413]">
              Day {state.currentDay} / 365
            </span>
            <button
              onClick={exportJson}
              className="hidden rounded-lg border border-[#e6e2d8] px-2.5 py-1 text-xs font-medium text-[#6b6a65] transition-colors hover:bg-[#f7f5f0] hover:text-[#141413] sm:inline-flex"
            >
              Export
            </button>
            <label className="hidden cursor-pointer rounded-lg border border-[#e6e2d8] px-2.5 py-1 text-xs font-medium text-[#6b6a65] transition-colors hover:bg-[#f7f5f0] hover:text-[#141413] sm:inline-flex">
              Import
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="flex gap-1 overflow-x-auto border-t border-[#e6e2d8] px-4 py-2 md:hidden">
          {NAV_ITEMS.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`shrink-0 rounded-lg px-3 py-1 text-xs transition-colors ${
                  active
                    ? 'bg-[#f7f5f0] font-semibold text-blue-800'
                    : 'font-medium text-[#6b6a65]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        {view === 'dashboard' && (
          <DashboardView onOpenDay={setModalDay} onNavigate={setView} />
        )}
        {view === 'syllabus' && <SyllabusView onOpenDay={setModalDay} />}
        {view === 'timer' && <TimerView />}
        {view === 'vocab' && <VocabView />}
        {view === 'checklists' && <ChecklistsView />}
        {view === 'journal' && <JournalView />}
        {view === 'guide' && <GuideView />}
      </main>

      <DayModal dayNumber={modalDay} onClose={() => setModalDay(null)} />

      {/* Ctrl+K Command Palette */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/30 pt-24 p-4 backdrop-blur-xs"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-[#e6e2d8] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              autoFocus
              type="text"
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
              placeholder="Jump to day (e.g. 103), topic, or CEFR level..."
              className="w-full border-b border-[#e6e2d8] px-4 py-3 text-sm text-[#141413] placeholder:text-[#6b6a65] focus:outline-none"
            />
            <div className="max-h-72 divide-y divide-[#e6e2d8] overflow-y-auto">
              {cmdResults.map((d) => (
                <button
                  key={d.day}
                  onClick={() => {
                    setModalDay(d.day);
                    setCmdOpen(false);
                    setCmdQuery('');
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-[#f7f5f0]"
                >
                  <span className="truncate font-medium text-[#141413]">
                    <span className="tabular-nums mr-2 text-xs font-semibold text-blue-800">
                      Day {d.day}
                    </span>
                    {d.title}
                  </span>
                  <span className="text-xs text-[#6b6a65]">{d.cefr}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
