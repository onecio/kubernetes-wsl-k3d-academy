import { useEffect, useState } from 'react';

export default function RolloutSimulator() {
  const [oldPods, setOldPods] = useState(3);
  const [newPods, setNewPods] = useState(0);
  const [newFailed, setNewFailed] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'rolling' | 'failed' | 'rolledback'>('idle');

  const total = 3;

  useEffect(() => {
    if (phase !== 'rolling') return;
    const interval = setInterval(() => {
      setOldPods((o) => {
        setNewPods((n) => {
          if (o > 0 && n < total) {
            return n + 1;
          }
          return n;
        });
        return Math.max(0, o - 1);
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (phase === 'rolling' && oldPods === 0 && newPods === total) {
      setTimeout(() => setNewFailed(true), 800);
    }
  }, [oldPods, newPods, phase]);

  const start = () => {
    setOldPods(3);
    setNewPods(0);
    setNewFailed(false);
    setPhase('rolling');
  };

  const rollback = () => {
    setNewPods(0);
    setOldPods(3);
    setNewFailed(false);
    setPhase('rolledback');
  };

  return (
    <div className="card my-6 p-5">
      <h3 className="text-title mb-4">Simulador de Rolling Update e Rollback</h3>
      <div className="mb-4 flex flex-wrap gap-2">
        <button type="button" onClick={start} disabled={phase === 'rolling'} className="btn btn-primary text-sm disabled:opacity-50">Iniciar rolling update</button>
        <button type="button" onClick={rollback} className="btn btn-secondary text-sm">Rollback</button>
        <button type="button" onClick={() => { setOldPods(3); setNewPods(0); setNewFailed(false); setPhase('idle'); }} className="btn btn-secondary text-sm">Reiniciar</button>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2 text-sm text-slate-600 dark:text-slate-400">Versão antiga (v1)</div>
        <div className="mb-4 flex gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} className={`h-10 w-10 rounded-lg ${i < oldPods ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`} aria-hidden="true" />
          ))}
        </div>
        <div className="mb-2 text-sm text-slate-600 dark:text-slate-400">Nova versão (v2)</div>
        <div className="flex gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} className={`h-10 w-10 rounded-lg ${i < newPods ? (newFailed ? 'bg-rose-500' : 'bg-emerald-500') : 'bg-slate-300 dark:bg-slate-700'}`} aria-hidden="true" />
          ))}
        </div>
        {newFailed && (
          <div className="mt-4 rounded border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-900/50 dark:bg-rose-900/20 dark:text-rose-200">
            Falha detectada na nova versão. Clique em Rollback para restaurar v1.
          </div>
        )}
        {phase === 'rolledback' && (
          <div className="mt-4 rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-900/20 dark:text-emerald-200">
            Rollback concluído. Todos os Pods voltaram para v1.
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        Cada quadrado representa um Pod. O simulador mostra o rolling update gradual, a falha simulada da v2 e a decisão de rollback.
      </p>
    </div>
  );
}
