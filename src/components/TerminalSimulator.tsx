import { useEffect, useRef, useState } from 'react';

interface Scenario {
  prompt: string;
  expected: string;
  output: string;
  hints: string[];
  explanation: string;
}

interface Props {
  title?: string;
  scenarios: Scenario[];
  onComplete?: () => void;
}

export default function TerminalSimulator({ title = 'Terminal educacional', scenarios, onComplete }: Props) {
  const [current, setCurrent] = useState(0);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ type: 'in' | 'out' | 'error'; text: string }[]>([
    { type: 'out', text: 'Terminal de simulação Kubernetes. Não executa um cluster real.' },
  ]);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [done, setDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const scenario = scenarios[current];

  const run = () => {
    const cmd = input.trim();
    if (!cmd) return;
    const normalized = cmd.replace(/\s+/g, ' ');
    const expected = scenario.expected.replace(/\s+/g, ' ');
    const nextHistory: typeof history = [...history, { type: 'in', text: `$ ${cmd}` }];
    if (normalized.startsWith(expected.split(' ').slice(0, 3).join(' ')) && normalized.includes(expected.split(' ').slice(-1)[0])) {
      nextHistory.push({ type: 'out', text: scenario.output });
      nextHistory.push({ type: 'out', text: scenario.explanation });
      setHistory(nextHistory);
      if (current + 1 >= scenarios.length) {
        setDone(true);
        onComplete?.();
      } else {
        setCurrent((c) => c + 1);
        setInput('');
        setHintsUsed(0);
      }
    } else {
      nextHistory.push({ type: 'error', text: `Comando não reconhecido para este exercício. Tente algo como: ${scenario.expected}` });
      setHistory(nextHistory);
    }
    setInput('');
  };

  const hint = () => {
    if (hintsUsed < scenario.hints.length) {
      setHistory((h) => [...h, { type: 'out', text: `Dica: ${scenario.hints[hintsUsed]}` }]);
      setHintsUsed((x) => x + 1);
    }
  };

  const reset = () => {
    setCurrent(0);
    setInput('');
    setHistory([{ type: 'out', text: 'Terminal de simulação Kubernetes. Não executa um cluster real.' }]);
    setHintsUsed(0);
    setDone(false);
  };

  return (
    <div className="card my-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-2 dark:border-slate-800">
        <span className="text-sm font-medium text-slate-200">{title}</span>
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-rose-500" />
          <span className="h-3 w-3 rounded-full bg-amber-500" />
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
        </div>
      </div>
      <div className="bg-[#0f172a] p-4 text-sm text-slate-200">
        <div className="h-64 overflow-y-auto font-mono">
          {history.map((h, i) => (
            <div key={i} className={`mb-1 whitespace-pre-wrap ${h.type === 'error' ? 'text-rose-400' : h.type === 'in' ? 'text-emerald-400' : 'text-slate-200'}`}>
              {h.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        {!done && (
          <div className="mt-3 flex items-center gap-2 border-t border-slate-700 pt-3">
            <span className="text-emerald-400">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && run()}
              className="flex-1 bg-transparent font-mono text-slate-100 outline-none"
              placeholder={scenario.expected}
              aria-label="Comando do terminal"
            />
            <button type="button" onClick={run} className="btn btn-primary text-xs">Executar</button>
            <button type="button" onClick={hint} className="btn btn-secondary text-xs">Dica</button>
          </div>
        )}
        {done && (
          <div className="mt-3 border-t border-slate-700 pt-3">
            <p className="text-emerald-400">Exercício concluído!</p>
            <button type="button" onClick={reset} className="btn btn-secondary mt-2 text-xs">Reiniciar</button>
          </div>
        )}
      </div>
    </div>
  );
}
