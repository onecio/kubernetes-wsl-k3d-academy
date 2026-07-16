import { useEffect, useRef, useState } from 'react';
import { search, type SearchResult } from '../services/search';

export default function Search() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setResults(search(query));
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-500 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 md:flex"
        aria-label="Buscar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        Buscar
        <kbd className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">Ctrl+K</kbd>
      </button>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Buscar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          role="button"
          tabIndex={-1}
          aria-label="Fechar busca"
        >
          <div
            className="absolute left-1/2 top-24 w-[min(90vw,640px)] -translate-x-1/2 rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="button"
            tabIndex={-1}
            aria-label="Painel de busca"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar lições, termos, laboratórios..."
                className="flex-1 bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                aria-label="Termo de busca"
              />
              <button onClick={() => setOpen(false)} className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400">Esc</button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {query.length > 0 && results.length === 0 && (
                <p className="px-4 py-6 text-center text-sm text-slate-500">Nenhum resultado encontrado.</p>
              )}
              {results.map((r) => (
                <a
                  key={`${r.type}-${r.title}`}
                  href={r.href}
                  onClick={() => setOpen(false)}
                  className="flex items-start gap-3 rounded-lg px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span className="mt-0.5 rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                    {r.type === 'lesson' ? 'Lição' : r.type === 'lab' ? 'Lab' : r.type === 'track' ? 'Trilha' : 'Glossário'}
                  </span>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{r.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{r.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
