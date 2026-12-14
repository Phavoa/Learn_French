'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ProgressStatus,
  STARTER_FLASHCARDS,
  VocabCard,
} from '@/data/curriculum';

export interface DayProgress {
  status: ProgressStatus;
  score?: number;
  minutesSpent: number;
  notes: string;
  completedSteps: number[]; // indices 0..11 of LESSON_TEMPLATE_STEPS
  updatedAt?: string;
}

export interface MistakeEntry {
  id: string;
  day: number;
  category: 'Grammar' | 'Vocabulary' | 'Pronunciation' | 'Listening' | 'Writing' | 'Speaking';
  mistake: string;
  correction: string;
  resolved: boolean;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  day: number;
  date: string;
  reflection: string;
  speakingDone: boolean;
}

export interface AppState {
  currentDay: number;
  darkMode: boolean;
  days: Record<number, DayProgress>;
  grammarStatus: Record<string, ProgressStatus>;
  vocabTopicStatus: Record<number, ProgressStatus>;
  flashcards: VocabCard[];
  mistakes: MistakeEntry[];
  journal: JournalEntry[];
}

const DEFAULT_STATE: AppState = {
  currentDay: 1,
  darkMode: false,
  days: {},
  grammarStatus: {},
  vocabTopicStatus: {},
  flashcards: STARTER_FLASHCARDS,
  mistakes: [],
  journal: [],
};

const STORAGE_KEY = 'mon_francais_state_v1';

interface ProgressContextValue {
  state: AppState;
  hydrated: boolean;
  setCurrentDay: (day: number) => void;
  toggleDarkMode: () => void;
  updateDay: (day: number, patch: Partial<DayProgress>) => void;
  addMinutesToDay: (day: number, minutes: number) => void;
  setGrammarStatus: (id: string, status: ProgressStatus) => void;
  setVocabTopicStatus: (id: number, status: ProgressStatus) => void;
  addFlashcard: (card: Omit<VocabCard, 'id'>) => void;
  updateFlashcardStatus: (id: string, status: ProgressStatus) => void;
  deleteFlashcard: (id: string) => void;
  addMistake: (entry: Omit<MistakeEntry, 'id' | 'createdAt' | 'resolved'>) => void;
  toggleMistakeResolved: (id: string) => void;
  deleteMistake: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'date'>) => void;
  exportJson: () => void;
  importJson: (file: File) => Promise<boolean>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<AppState>;
          setState({ ...DEFAULT_STATE, ...parsed });
        }
      } catch {
        // ignore corrupted storage
      }
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state, hydrated]);

  const setCurrentDay = (day: number) =>
    setState((s) => ({ ...s, currentDay: Math.max(1, Math.min(365, day)) }));

  const toggleDarkMode = () =>
    setState((s) => ({ ...s, darkMode: !s.darkMode }));

  const updateDay = (day: number, patch: Partial<DayProgress>) =>
    setState((s) => {
      const prev = s.days[day] ?? {
        status: 'Not started',
        minutesSpent: 0,
        notes: '',
        completedSteps: [],
      };
      return {
        ...s,
        days: {
          ...s.days,
          [day]: { ...prev, ...patch, updatedAt: new Date().toISOString() },
        },
      };
    });

  const addMinutesToDay = (day: number, minutes: number) =>
    setState((s) => {
      const prev = s.days[day] ?? {
        status: 'Practising',
        minutesSpent: 0,
        notes: '',
        completedSteps: [],
      };
      return {
        ...s,
        days: {
          ...s.days,
          [day]: {
            ...prev,
            minutesSpent: prev.minutesSpent + minutes,
            status: prev.status === 'Not started' ? 'Practising' : prev.status,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });

  const setGrammarStatus = (id: string, status: ProgressStatus) =>
    setState((s) => ({
      ...s,
      grammarStatus: { ...s.grammarStatus, [id]: status },
    }));

  const setVocabTopicStatus = (id: number, status: ProgressStatus) =>
    setState((s) => ({
      ...s,
      vocabTopicStatus: { ...s.vocabTopicStatus, [id]: status },
    }));

  const addFlashcard = (card: Omit<VocabCard, 'id'>) =>
    setState((s) => ({
      ...s,
      flashcards: [{ ...card, id: `vc-${Date.now()}` }, ...s.flashcards],
    }));

  const updateFlashcardStatus = (id: string, status: ProgressStatus) =>
    setState((s) => ({
      ...s,
      flashcards: s.flashcards.map((c) => (c.id === id ? { ...c, status } : c)),
    }));

  const deleteFlashcard = (id: string) =>
    setState((s) => ({
      ...s,
      flashcards: s.flashcards.filter((c) => c.id !== id),
    }));

  const addMistake = (entry: Omit<MistakeEntry, 'id' | 'createdAt' | 'resolved'>) =>
    setState((s) => ({
      ...s,
      mistakes: [
        {
          ...entry,
          id: `m-${Date.now()}`,
          resolved: false,
          createdAt: new Date().toLocaleDateString(),
        },
        ...s.mistakes,
      ],
    }));

  const toggleMistakeResolved = (id: string) =>
    setState((s) => ({
      ...s,
      mistakes: s.mistakes.map((m) =>
        m.id === id ? { ...m, resolved: !m.resolved } : m
      ),
    }));

  const deleteMistake = (id: string) =>
    setState((s) => ({
      ...s,
      mistakes: s.mistakes.filter((m) => m.id !== id),
    }));

  const addJournalEntry = (entry: Omit<JournalEntry, 'id' | 'date'>) =>
    setState((s) => ({
      ...s,
      journal: [
        {
          ...entry,
          id: `j-${Date.now()}`,
          date: new Date().toLocaleDateString(),
        },
        ...s.journal,
      ],
    }));

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mon-francais-progress-day-${state.currentDay}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<AppState>;
      if (typeof parsed !== 'object' || parsed === null) return false;
      setState({ ...DEFAULT_STATE, ...parsed });
      return true;
    } catch {
      return false;
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        hydrated,
        setCurrentDay,
        toggleDarkMode,
        updateDay,
        addMinutesToDay,
        setGrammarStatus,
        setVocabTopicStatus,
        addFlashcard,
        updateFlashcardStatus,
        deleteFlashcard,
        addMistake,
        toggleMistakeResolved,
        deleteMistake,
        addJournalEntry,
        exportJson,
        importJson,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
