import Fuse from 'fuse.js';
import lessons from '../data/lessons.json';
import glossary from '../data/glossary.json';
import labs from '../data/labs.json';
import tracks from '../data/tracks.json';

export type SearchResult = {
  type: 'lesson' | 'glossary' | 'lab' | 'track';
  title: string;
  slug?: string;
  description: string;
  href: string;
};

const allItems: SearchResult[] = [
  ...lessons.map((l) => ({
    type: 'lesson' as const,
    title: l.title,
    slug: l.slug,
    description: l.summary,
    href: `/licao/${l.slug}/`,
  })),
  ...glossary.map((g) => ({
    type: 'glossary' as const,
    title: g.term,
    slug: undefined,
    description: g.definition,
    href: `/glossario/?term=${encodeURIComponent(g.term)}`,
  })),
  ...labs.map((l) => ({
    type: 'lab' as const,
    title: l.title,
    slug: l.slug,
    description: l.description,
    href: `/laboratorios/${l.slug}/`,
  })),
  ...tracks.map((t) => ({
    type: 'track' as const,
    title: t.title,
    slug: t.slug,
    description: t.description,
    href: `/trilhas/${t.slug}/`,
  })),
];

const fuse = new Fuse(allItems, {
  keys: ['title', 'description'],
  threshold: 0.35,
  includeScore: true,
});

export function search(query: string): SearchResult[] {
  if (!query || query.length < 2) return [];
  return fuse.search(query).map((r) => r.item);
}

export function getAllItems(): SearchResult[] {
  return allItems;
}
