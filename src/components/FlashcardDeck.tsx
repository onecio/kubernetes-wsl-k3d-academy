import { useState } from 'react';

interface Card {
  front: string;
  back: string;
}

interface Props {
  cards: Card[];
  title?: string;
}

export default function FlashcardDeck({ cards, title = 'Flashcards' }: Props) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  const card = cards[index];

  const next = (ok: boolean) => {
    if (ok) setKnown((k) => k + 1);
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };

  return (
    <div className="card my-6 p-5">
      <h3 className="text-title mb-4">{title}</h3>
      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        className="relative min-h-[160px] w-full rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800/50"
        aria-live="polite"
      >
        <p className="text-xl font-medium text-slate-900 dark:text-white">{flipped ? card.back : card.front}</p>
        <p className="mt-4 text-xs text-slate-500">{flipped ? 'Clique para ver a frente' : 'Clique para revelar'}</p>
      </button>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-slate-500">{index + 1} / {cards.length} • Dominadas: {known}</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => next(false)} className="btn btn-secondary text-sm">Preciso revisar</button>
          <button type="button" onClick={() => next(true)} className="btn btn-primary text-sm">Já sei</button>
        </div>
      </div>
    </div>
  );
}
