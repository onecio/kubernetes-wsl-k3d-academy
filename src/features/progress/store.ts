import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ProgressState } from '../../types';

const CURRENT_VERSION = 1;

interface ProgressStore extends ProgressState {
  completeLesson: (id: string) => void;
  uncompleteLesson: (id: string) => void;
  completeLab: (id: string) => void;
  recordQuizScore: (id: string, score: number) => void;
  recordFlashcardScore: (id: string, score: number) => void;
  visit: (id: string) => void;
  toggleFavorite: (id: string) => void;
  reset: () => void;
  exportJson: () => string;
  importJson: (json: string) => boolean;
}

const initialState: ProgressState = {
  version: CURRENT_VERSION,
  completedLessons: [],
  completedLabs: [],
  quizScores: {},
  flashcardScores: {},
  lastVisited: [],
  favorites: [],
};

export const useProgress = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      completeLesson: (id) =>
        set((s) => ({
          completedLessons: Array.from(new Set([...s.completedLessons, id])),
        })),
      uncompleteLesson: (id) =>
        set((s) => ({
          completedLessons: s.completedLessons.filter((x) => x !== id),
        })),
      completeLab: (id) =>
        set((s) => ({
          completedLabs: Array.from(new Set([...s.completedLabs, id])),
        })),
      recordQuizScore: (id, score) =>
        set((s) => ({
          quizScores: { ...s.quizScores, [id]: Math.max(score, s.quizScores[id] || 0) },
        })),
      recordFlashcardScore: (id, score) =>
        set((s) => ({
          flashcardScores: { ...s.flashcardScores, [id]: Math.max(score, s.flashcardScores[id] || 0) },
        })),
      visit: (id) =>
        set((s) => ({
          lastVisited: Array.from(new Set([id, ...s.lastVisited])).slice(0, 10),
        })),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((x) => x !== id)
            : [...s.favorites, id],
        })),
      reset: () => set(initialState),
      exportJson: () => JSON.stringify(get(), null, 2),
      importJson: (json) => {
        try {
          const parsed = JSON.parse(json);
          if (parsed.version && parsed.version <= CURRENT_VERSION) {
            set({ ...parsed, version: CURRENT_VERSION });
            return true;
          }
          return false;
        } catch {
          return false;
        }
      },
    }),
    {
      name: 'kubernetes-lab-progress',
      version: CURRENT_VERSION,
      migrate: (persistedState: unknown) => {
        const s = persistedState as ProgressState;
        return { ...initialState, ...s, version: CURRENT_VERSION };
      },
    }
  )
);
