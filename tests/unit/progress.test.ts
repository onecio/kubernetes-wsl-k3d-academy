import { describe, it, expect } from 'vitest';

describe('progress data shape', () => {
  it('lessons json has required fields', async () => {
    const lessons = (await import('../../src/data/lessons.json')).default;
    expect(lessons.length).toBeGreaterThan(0);
    const first = lessons[0];
    expect(first).toHaveProperty('id');
    expect(first).toHaveProperty('slug');
    expect(first).toHaveProperty('title');
    expect(first).toHaveProperty('level');
  });

  it('tracks reference valid lessons', async () => {
    const lessons = (await import('../../src/data/lessons.json')).default;
    const tracks = (await import('../../src/data/tracks.json')).default;
    const ids = new Set(lessons.map((l: { id: string }) => l.id));
    for (const track of tracks) {
      for (const id of track.lessonIds) {
        expect(ids.has(id)).toBe(true);
      }
    }
  });
});
