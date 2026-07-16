import { useState } from 'react';
import type { QuizQuestion } from '../types';

interface Props {
  questions: QuizQuestion[];
  onComplete?: (score: number, total: number) => void;
}

export default function Quiz({ questions, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[index];
  const isCorrect = q && selected.every((s) => q.correct.includes(s)) && selected.length === q.correct.length;

  const submit = () => {
    if (!q) return;
    setSubmitted(true);
    if (isCorrect) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      onComplete?.(score + (isCorrect ? 1 : 0), questions.length);
    } else {
      setIndex((i) => i + 1);
      setSelected([]);
      setSubmitted(false);
    }
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="card p-6 text-center">
        <h3 className="text-headline">Quiz concluído!</h3>
        <p className="mt-2 text-3xl font-bold text-blue-600">{score}/{questions.length}</p>
        <p className="mt-1 text-slate-600 dark:text-slate-400">{pct}% de acerto</p>
        <button type="button" onClick={() => { setIndex(0); setSelected([]); setSubmitted(false); setScore(0); setFinished(false); }} className="btn btn-primary mt-4">Refazer</button>
      </div>
    );
  }

  if (!q) return null;

  const toggle = (id: string) => {
    if (submitted) return;
    if (q.type === 'single' || q.type === 'true_false') {
      setSelected([id]);
    } else {
      setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    }
  };

  return (
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
        <span>Pergunta {index + 1} de {questions.length}</span>
        <span>Acertos: {score}</span>
      </div>
      <h3 className="text-title mb-4">{q.question}</h3>
      <div className="space-y-2" role="group" aria-label="Opções">
        {q.options.map((opt) => {
          const isSelected = selected.includes(opt.id);
          const isCorrectOpt = q.correct.includes(opt.id);
          let stateClass = 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900';
          if (submitted) {
            if (isCorrectOpt) stateClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20';
            else if (isSelected) stateClass = 'border-rose-500 bg-rose-50 dark:bg-rose-900/20';
          } else if (isSelected) {
            stateClass = 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-900/20';
          }
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggle(opt.id)}
              disabled={submitted}
              className={`w-full rounded-lg border p-3 text-left transition ${stateClass}`}
              aria-pressed={isSelected}
            >
              <span className="font-medium">{opt.text}</span>
            </button>
          );
        })}
      </div>
      {submitted && (
        <div className={`mt-4 rounded-lg p-4 ${isCorrect ? 'border border-emerald-200 bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-900/20' : 'border border-rose-200 bg-rose-50 dark:border-rose-900/50 dark:bg-rose-900/20'}`}>
          <p className="font-semibold">{isCorrect ? 'Resposta correta' : 'Resposta incorreta'}</p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">{q.explanation}</p>
        </div>
      )}
      <div className="mt-4 flex justify-end">
        {!submitted ? (
          <button type="button" onClick={submit} disabled={selected.length === 0} className="btn btn-primary disabled:opacity-50">Verificar</button>
        ) : (
          <button type="button" onClick={next} className="btn btn-primary">{index + 1 >= questions.length ? 'Finalizar' : 'Próxima'}</button>
        )}
      </div>
    </div>
  );
}
