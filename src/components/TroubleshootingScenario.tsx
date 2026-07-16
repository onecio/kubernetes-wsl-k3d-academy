import { useState } from 'react';

interface Step {
  command: string;
  result: string;
  interpretation: string;
}

interface Scenario {
  title: string;
  symptom: string;
  steps: Step[];
  fix: string;
}

interface Props {
  scenario: Scenario;
}

export default function TroubleshootingScenario({ scenario }: Props) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  const step = scenario.steps[index];

  const reveal = () => setRevealed(true);

  const next = () => {
    setRevealed(false);
    if (index + 1 >= scenario.steps.length) {
      setDone(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const reset = () => {
    setIndex(0);
    setRevealed(false);
    setDone(false);
  };

  return (
    <div className="card my-6 p-5">
      <h3 className="text-title">{scenario.title}</h3>
      <p className="mt-1 text-slate-700 dark:text-slate-300">{scenario.symptom}</p>

      {!done ? (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Diagnóstico {index + 1} de {scenario.steps.length}</p>
          <p className="mt-2 font-mono text-slate-900 dark:text-white">$ {step.command}</p>
          {!revealed ? (
            <button type="button" onClick={reveal} className="btn btn-primary mt-3 text-sm">Executar comando e interpretar</button>
          ) : (
            <>
              <pre className="mt-3 overflow-x-auto rounded bg-[#0f172a] p-3 text-xs text-slate-100">{step.result}</pre>
              <div className="mt-3 rounded border border-blue-100 bg-blue-50 p-3 text-sm dark:border-blue-900/50 dark:bg-blue-900/20">
                <p className="font-semibold text-blue-900 dark:text-blue-200">Interpretação</p>
                <p className="mt-1">{step.interpretation}</p>
              </div>
              <button type="button" onClick={next} className="btn btn-secondary mt-3 text-sm">Próximo</button>
            </>
          )}
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/50 dark:bg-emerald-900/20">
          <p className="font-semibold text-emerald-900 dark:text-emerald-200">Correção recomendada</p>
          <p className="mt-1 text-slate-800 dark:text-slate-200">{scenario.fix}</p>
          <button type="button" onClick={reset} className="btn btn-secondary mt-3 text-sm">Reiniciar cenário</button>
        </div>
      )}
    </div>
  );
}
