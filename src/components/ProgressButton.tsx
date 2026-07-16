import { useEffect, useState } from 'react';
import { useProgress } from '../features/progress/store';

interface Props {
  lessonId: string;
}

export default function ProgressButton({ lessonId }: Props) {
  const [mounted, setMounted] = useState(false);
  const complete = useProgress((s) => s.completeLesson);
  const uncomplete = useProgress((s) => s.uncompleteLesson);
  const visit = useProgress((s) => s.visit);
  const isCompleted = useProgress((s) => s.completedLessons.includes(lessonId));

  useEffect(() => {
    setMounted(true);
    visit(lessonId);
  }, [lessonId, visit]);

  if (!mounted) return null;

  return (
    <button
      type="button"
      onClick={() => (isCompleted ? uncomplete(lessonId) : complete(lessonId))}
      className={`mb-8 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
        isCompleted
          ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900/50 dark:bg-emerald-900/20 dark:text-emerald-200'
          : 'btn btn-primary'
      }`}
      aria-pressed={isCompleted}
    >
      {isCompleted ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          Concluído
        </>
      ) : (
        'Marcar como concluído'
      )}
    </button>
  );
}
