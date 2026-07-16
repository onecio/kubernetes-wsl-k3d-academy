import { useState } from 'react';

interface FieldInfo {
  path: string;
  label: string;
  description: string;
  required?: boolean;
}

interface Props {
  yaml: string;
  fields: FieldInfo[];
  title?: string;
}

export default function YamlExplorer({ yaml, fields, title = 'Explorador de YAML' }: Props) {
  const [selected, setSelected] = useState<FieldInfo | null>(null);
  const [view, setView] = useState<'yaml' | 'visual'>('yaml');

  const lines = yaml.split('\n');

  return (
    <div className="card my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
        <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
        <div className="flex rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
          <button type="button" onClick={() => setView('yaml')} className={`px-3 py-1 text-sm ${view === 'yaml' ? 'bg-blue-600 text-white' : 'text-slate-700 dark:text-slate-300'}`}>YAML</button>
          <button type="button" onClick={() => setView('visual')} className={`px-3 py-1 text-sm ${view === 'visual' ? 'bg-blue-600 text-white' : 'text-slate-700 dark:text-slate-300'}`}>Visual</button>
        </div>
      </div>
      <div className="grid md:grid-cols-2">
        <div className="max-h-96 overflow-auto bg-[#0f172a] p-4 text-sm text-slate-100">
          {view === 'yaml' ? (
            <pre className="font-mono">
              {lines.map((line, i) => {
                const key = line.trim().split(':')[0];
                const field = fields.find((f) => f.path === key || line.includes(` ${f.path}:`) || line.startsWith(`${f.path}:`));
                return (
                  <div
                    key={i}
                    className={`${field ? 'cursor-pointer hover:bg-slate-700' : ''} ${selected?.path === field?.path ? 'bg-blue-900/40' : ''}`}
                    onClick={() => field && setSelected(field)}
                    onKeyDown={(e) => e.key === 'Enter' && field && setSelected(field)}
                    role="button"
                    tabIndex={field ? 0 : -1}
                    aria-label={field ? `Selecionar campo ${field.label}` : undefined}
                  >
                    {line || ' '}
                  </div>
                );
              })}
            </pre>
          ) : (
            <div className="space-y-3 p-2">
              <div className="rounded border border-slate-600 bg-slate-800 p-3">
                <p className="font-semibold text-blue-300">Deployment</p>
                <p className="text-xs text-slate-400">Gerencia réplicas e atualizações</p>
              </div>
              <div className="ml-4 rounded border border-slate-600 bg-slate-800 p-3">
                <p className="font-semibold text-emerald-300">ReplicaSet</p>
                <p className="text-xs text-slate-400">Criado automaticamente</p>
              </div>
              <div className="ml-8 rounded border border-slate-600 bg-slate-800 p-3">
                <p className="font-semibold text-amber-300">Pods</p>
                <p className="text-xs text-slate-400">Unidades de execução</p>
              </div>
              <div className="rounded border border-slate-600 bg-slate-800 p-3">
                <p className="font-semibold text-violet-300">Service</p>
                <p className="text-xs text-slate-400">Endpoint estável</p>
              </div>
            </div>
          )}
        </div>
        <div className="border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:border-t-0 md:border-l">
          {selected ? (
            <>
              <p className="font-mono text-lg font-semibold text-slate-900 dark:text-white">{selected.label}</p>
              {selected.required && <span className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">Obrigatório</span>}
              <p className="mt-3 text-slate-700 dark:text-slate-300">{selected.description}</p>
            </>
          ) : (
            <p className="text-slate-500 dark:text-slate-400">Clique em um campo do YAML para ver a documentação contextual.</p>
          )}
        </div>
      </div>
    </div>
  );
}
