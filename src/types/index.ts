export interface Lesson {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  prerequisites: string[];
  objectives: string[];
  concepts: string[];
  commands: string[];
  examples: { lang: string; code: string }[];
  content: string;
  relatedLessons: string[];
}

export interface Track {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  lessonIds: string[];
}

export interface GlossaryTerm {
  term: string;
  translation: string;
  definition: string;
  technical: string;
  example?: string;
  related?: string[];
}

export interface Lab {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'single' | 'multiple' | 'true_false';
  options: { id: string; text: string }[];
  correct: string[];
  explanation: string;
  lessonId?: string;
}

export interface ProgressState {
  version: number;
  completedLessons: string[];
  completedLabs: string[];
  quizScores: Record<string, number>;
  flashcardScores: Record<string, number>;
  lastVisited: string[];
  favorites: string[];
}
