import { useState } from 'react';

interface Option {
  id: string;
  label: string;
}

interface Question {
  id: string;
  question: string;
  options: Option[];
}

interface Outcome {
  recommendation: string;
  explanation: string;
}

interface Props {
  title: string;
  questions: Question[];
  outcomes: Record<string, Outcome>;
}

export default function ResourceChooser({ title, questions, outcomes }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const choose = (qid: string, oid: string) => {
    setAnswers((a) => ({ ...a, [qid]: oid }));
  };

  const key = questions.map((q) => answers[q.id]).join('|');
  const outcome = outcomes[key];

  return (
    <div className="card my-6 p-5">
      <h3 className="text-title mb-4">{title}</h3>
      {questions.map((q) => (
        <div key={q.id} className="mb-5">
          <p className="mb-2 font-medium text-slate-900 dark:text-white">{q.question}</p>
          <div className="flex flex-wrap gap-2">
            {q.options.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => choose(q.id, o.id)}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  answers[q.id] === o.id
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      {outcome && (
        <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-900/20">
          <p className="font-semibold text-blue-900 dark:text-blue-200">Recomendação: {outcome.recommendation}</p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">{outcome.explanation}</p>
        </div>
      )}
    </div>
  );
}
