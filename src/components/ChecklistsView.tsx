'use client';

import { useState } from 'react';
import {
  CefrLevel,
  GRAMMAR_CHECKLIST,
  ProgressStatus,
  STATUS_OPTIONS,
  VOCAB_TOPICS,
} from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';

export function ChecklistsView() {
  const { state, setGrammarStatus, setVocabTopicStatus } = useProgress();
  const [tab, setTab] = useState<'grammar' | 'vocab'>('grammar');
  const [cefr, setCefr] = useState<'ALL' | CefrLevel>('ALL');

  const filteredGrammar = GRAMMAR_CHECKLIST.filter(
    (g) => cefr === 'ALL' || g.cefr === cefr
  );
  const filteredVocab = VOCAB_TOPICS.filter(
    (v) => cefr === 'ALL' || v.cefr === cefr
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
            Master Checklists
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track mastery across all authoritative grammar points and 52 vocabulary domains.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setTab('grammar')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              tab === 'grammar'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Grammar ({GRAMMAR_CHECKLIST.length})
          </button>
          <button
            onClick={() => setTab('vocab')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              tab === 'vocab'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Vocabulary Topics ({VOCAB_TOPICS.length})
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        {(['ALL', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
          <button
            key={lvl}
            onClick={() => setCefr(lvl)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              cefr === lvl
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {tab === 'grammar'
          ? filteredGrammar.map((item) => {
              const st = state.grammarStatus[item.id] ?? 'Not started';
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                      {item.cefr}
                    </span>
                    <span className="ml-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                      {item.topic}
                    </span>
                  </div>
                  <select
                    value={st}
                    onChange={(e) =>
                      setGrammarStatus(item.id, e.target.value as ProgressStatus)
                    }
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })
          : filteredVocab.map((item) => {
              const st = state.vocabTopicStatus[item.id] ?? 'Not started';
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                      {item.cefr}
                    </span>
                    <span className="ml-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                      {item.id}. {item.topic}
                    </span>
                  </div>
                  <select
                    value={st}
                    onChange={(e) =>
                      setVocabTopicStatus(item.id, e.target.value as ProgressStatus)
                    }
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
      </div>
    </div>
  );
}
