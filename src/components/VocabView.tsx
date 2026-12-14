'use client';

import { useState } from 'react';
import { CefrLevel, ProgressStatus } from '@/data/curriculum';
import { useProgress } from '@/context/ProgressContext';
import { StatusBadge } from './StatusBadge';

const FRENCH_SOUNDS = [
  { symbol: 'é', label: 'accent aigu', example: 'café', tip: 'Like "ay" in say (short)' },
  { symbol: 'è / ê', label: 'accent grave / circonflexe', example: 'père, fête', tip: 'Open "eh" as in bed' },
  { symbol: 'ç', label: 'cédille', example: 'français', tip: 'Soft "s" before a, o, u' },
  { symbol: 'à / ù', label: 'accent grave', example: 'à, où', tip: 'Distinguishes meaning' },
  { symbol: 'an / en', label: 'nasal vowel', example: 'enfant', tip: 'Nasal "ah", no hard n' },
  { symbol: 'on', label: 'nasal vowel', example: 'bonjour', tip: 'Nasal "oh", no hard n' },
  { symbol: 'in / ain', label: 'nasal vowel', example: 'matin, pain', tip: 'Nasal "eh", no hard n' },
  { symbol: 'u', label: 'French u', example: 'tu, salut', tip: 'Round lips like "oo", say "ee"' },
];

export function VocabView() {
  const { state, addFlashcard, updateFlashcardStatus, deleteFlashcard } = useProgress();
  const [mode, setMode] = useState<'deck' | 'quiz'>('deck');
  const [quizIdx, setQuizIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [french, setFrench] = useState('');
  const [english, setEnglish] = useState('');
  const [gender, setGender] = useState('');
  const [pronunciation, setPronunciation] = useState('');
  const [example, setExample] = useState('');
  const [cefr, setCefr] = useState<CefrLevel>('A1');

  const speakFrench = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'fr-FR';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!french.trim() || !english.trim()) return;
    addFlashcard({
      french: french.trim(),
      english: english.trim(),
      gender: gender.trim() || undefined,
      pronunciation: pronunciation.trim() || undefined,
      example: example.trim() || french.trim(),
      cefr,
      dateIntroduced: `Day ${state.currentDay}`,
      status: 'Introduced',
    });
    setFrench('');
    setEnglish('');
    setGender('');
    setPronunciation('');
    setExample('');
  };

  const currentCard = state.flashcards[quizIdx % Math.max(1, state.flashcards.length)];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
            Vocabulary Bank &amp; Flashcards
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Learn words in context with gender, pronunciation, and example sentences.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setMode('deck')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              mode === 'deck'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Word Bank ({state.flashcards.length})
          </button>
          <button
            onClick={() => {
              setMode('quiz');
              setFlipped(false);
            }}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              mode === 'quiz'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Flashcard Quiz
          </button>
        </div>
      </div>

      {mode === 'quiz' ? (
        state.flashcards.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            No flashcards yet. Add a word in the Word Bank tab!
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-4">
            <div
              onClick={() => setFlipped((f) => !f)}
              className="flex min-h-[240px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-slate-200 bg-white p-8 text-center shadow-sm transition hover:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {flipped ? 'Meaning & Example' : 'French (Click to flip)'}
              </span>
              {!flipped ? (
                <>
                  <p className="mt-3 font-serif text-3xl font-bold text-slate-900 dark:text-white">
                    {currentCard.french}
                  </p>
                  {currentCard.pronunciation && (
                    <p className="mt-1 text-sm text-slate-500">
                      /{currentCard.pronunciation}/
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakFrench(currentCard.french);
                    }}
                    className="mt-4 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-900/40 dark:text-blue-300"
                  >
                    Pronounce
                  </button>
                </>
              ) : (
                <>
                  <p className="mt-3 text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    {currentCard.english}
                  </p>
                  {currentCard.gender && (
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {currentCard.gender}
                    </p>
                  )}
                  <p className="mt-3 text-sm italic text-slate-600 dark:text-slate-300">
                    “{currentCard.example}”
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                {(
                  ['Requires revision', 'Developing', 'Mastered'] as ProgressStatus[]
                ).map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      updateFlashcardStatus(currentCard.id, st);
                      setFlipped(false);
                      setQuizIdx((i) => (i + 1) % state.flashcards.length);
                    }}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  setFlipped(false);
                  setQuizIdx((i) => (i + 1) % state.flashcards.length);
                }}
                className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
              >
                Next Card
              </button>
            </div>
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleAdd}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Add Vocabulary Card
            </h3>
            <input
              required
              value={french}
              onChange={(e) => setFrench(e.target.value)}
              placeholder="French word / expression"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              required
              value={english}
              onChange={(e) => setEnglish(e.target.value)}
              placeholder="English meaning"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                placeholder="Gender (m./f.)"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
              <select
                value={cefr}
                onChange={(e) => setCefr(e.target.value as CefrLevel)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
              </select>
            </div>
            <input
              value={pronunciation}
              onChange={(e) => setPronunciation(e.target.value)}
              placeholder="Pronunciation guide (optional)"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <textarea
              rows={2}
              value={example}
              onChange={(e) => setExample(e.target.value)}
              placeholder="Example sentence in French"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              + Add to Bank
            </button>
          </form>

        <div className="space-y-6 lg:col-span-2">
          {/* French Accents & Sounds Trainer */}
          <div className="rounded-xl border border-[#e6e2d8] bg-white p-5">
            <h3 className="text-sm font-semibold text-[#141413]">
              French Accents &amp; Sounds (Click to hear)
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {FRENCH_SOUNDS.map((s) => (
                <button
                  key={s.symbol}
                  type="button"
                  onClick={() => speakFrench(s.example)}
                  className="rounded-lg border border-[#e6e2d8] bg-[#f7f5f0] p-2.5 text-left transition-colors hover:border-blue-800"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-base font-bold text-blue-800">
                      {s.symbol}
                    </span>
                    <span className="text-[10px] text-[#6b6a65]">{s.example}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#6b6a65]">{s.tip}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {state.flashcards.map((card) => (
              <div
                key={card.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                      {card.french}
                    </span>
                    <button
                      onClick={() => speakFrench(card.french)}
                      className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-700 hover:bg-blue-100 dark:bg-blue-900/40 dark:text-blue-300"
                      title="Listen"
                    >
                      Listen
                    </button>
                    <span className="text-xs text-slate-400">{card.cefr}</span>
                    {card.gender && (
                      <span className="text-xs text-slate-500">({card.gender})</span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {card.english}
                  </p>
                  <p className="text-xs italic text-slate-500">“{card.example}”</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={card.status} />
                  <button
                    onClick={() => deleteFlashcard(card.id)}
                    className="rounded p-1 text-xs text-slate-400 hover:text-rose-600"
                    title="Delete card"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
