import { useState } from 'react';
import CodeBlock from './CodeBlock';

interface Token {
  text: string;
  meaning: string;
}

interface Props {
  command: string;
  tokens: Token[];
  where?: string;
  prerequisites?: string[];
  expected?: string;
  validation?: string;
  undo?: string;
  risk?: string;
  commonError?: string;
}

export default function CommandExplainer({
  command,
  tokens,
  where = 'Terminal Ubuntu no WSL2',
  prerequisites = [],
  expected,
  validation,
  undo,
  risk,
  commonError,
}: Props) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="card my-6 overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
        <h3 className="font-semibold text-slate-900 dark:text-white">Explorador de comando</h3>
      </div>
      <div className="p-4">
        <CodeBlock code={command} lang="bash" />

        <div className="mt-4 flex flex-wrap gap-2">
          {tokens.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(active === i ? null : i)}
              className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                active === i
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
              aria-pressed={active === i}
            >
              {t.text}
            </button>
          ))}
        </div>

        {active !== null && (
          <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-900/20">
            <p className="font-mono font-semibold text-blue-900 dark:text-blue-200">{tokens[active].text}</p>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{tokens[active].meaning}</p>
          </div>
        )}

        <dl className="mt-6 grid gap-3 text-sm md:grid-cols-2">
          <div>
            <dt className="font-semibold text-slate-500 dark:text-slate-400">Onde executar</dt>
            <dd className="text-slate-900 dark:text-slate-100">{where}</dd>
          </div>
          {prerequisites.length > 0 && (
            <div>
              <dt className="font-semibold text-slate-500 dark:text-slate-400">Pré-requisitos</dt>
              <dd className="text-slate-900 dark:text-slate-100">{prerequisites.join(', ')}</dd>
            </div>
          )}
          {expected && (
            <div className="md:col-span-2">
              <dt className="font-semibold text-slate-500 dark:text-slate-400">Resultado esperado</dt>
              <dd className="text-slate-900 dark:text-slate-100">{expected}</dd>
            </div>
          )}
          {validation && (
            <div className="md:col-span-2">
              <dt className="font-semibold text-slate-500 dark:text-slate-400">Como validar</dt>
              <dd className="text-slate-900 dark:text-slate-100">{validation}</dd>
            </div>
          )}
          {undo && (
            <div>
              <dt className="font-semibold text-slate-500 dark:text-slate-400">Como desfazer</dt>
              <dd className="font-mono text-slate-900 dark:text-slate-100">{undo}</dd>
            </div>
          )}
          {risk && (
            <div>
              <dt className="font-semibold text-rose-600 dark:text-rose-400">Risco</dt>
              <dd className="text-slate-900 dark:text-slate-100">{risk}</dd>
            </div>
          )}
          {commonError && (
            <div className="md:col-span-2">
              <dt className="font-semibold text-amber-600 dark:text-amber-400">Erro comum</dt>
              <dd className="text-slate-900 dark:text-slate-100">{commonError}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
