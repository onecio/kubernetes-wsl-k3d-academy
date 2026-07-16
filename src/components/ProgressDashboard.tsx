import { useEffect, useRef, useState } from 'react';
import { useProgress } from '../features/progress/store';
import ProgressBar from './ProgressBar';
import lessons from '../data/lessons.json';

interface Props {
  totalLessons: number;
  totalLabs: number;
}

export default function ProgressDashboard({ totalLessons, totalLabs }: Props) {
  const [mounted, setMounted] = useState(false);
  const completedLessons = useProgress((s) => s.completedLessons);
  const completedLabs = useProgress((s) => s.completedLabs);
  const lastVisited = useProgress((s) => s.lastVisited);
  const reset = useProgress((s) => s.reset);
  const exportJson = useProgress((s) => s.exportJson);
  const importJson = useProgress((s) => s.importJson);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="card p-6">Carregando progresso...</div>;

  const lessonPct = Math.round((completedLessons.length / totalLessons) * 100);
  const labPct = Math.round((completedLabs.length / totalLabs) * 100);

  const handleExport = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kubernetes-lab-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importJson(reader.result as string);
      alert(ok ? 'Progresso importado com sucesso.' : 'Arquivo inválido ou versão incompatível.');
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <p className="text-sm text-slate-500">Lições concluídas</p>
          <p className="text-3xl font-bold">{completedLessons.length} <span className="text-base font-normal text-slate-500">/ {totalLessons}</span></p>
          <ProgressBar value={lessonPct} label="Progresso em lições" className="mt-3" />
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Laboratórios concluídos</p>
          <p className="text-3xl font-bold">{completedLabs.length} <span className="text-base font-normal text-slate-500">/ {totalLabs}</span></p>
          <ProgressBar value={labPct} label="Progresso em labs" className="mt-3" />
        </div>
      </div>

      {lastVisited.length > 0 && (
        <div className="card p-5">
          <h2 className="text-title mb-3">Últimas páginas visitadas</h2>
          <ul className="space-y-2">
            {lastVisited.map((id) => {
              const lesson = lessons.find((l) => l.id === id);
              return lesson ? (
                <li key={id}>
                  <a href={`/licao/${lesson.slug}/`} className="text-blue-600 hover:underline dark:text-blue-400">{lesson.title}</a>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      )}

      <div className="card p-5">
        <h2 className="text-title mb-3">Gerenciar dados</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleExport} className="btn btn-secondary text-sm">Exportar progresso</button>
          <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-secondary text-sm">Importar progresso</button>
          <button type="button" onClick={() => { if (confirm('Tem certeza? Todo o progresso será apagado.')) reset(); }} className="btn btn-secondary text-sm text-rose-600">Reiniciar</button>
        </div>
        <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" aria-label="Importar progresso" />
      </div>
    </div>
  );
}
