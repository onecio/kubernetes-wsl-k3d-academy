import { describe, it, expect } from 'vitest';
import { slugify, formatDuration, levelLabel } from '../../src/utils/helpers';

describe('helpers', () => {
  it('slugify converts titles to URL slugs', () => {
    expect(slugify('Kubernetes Lab: Do Zero ao SRE!')).toBe('kubernetes-lab-do-zero-ao-sre');
  });

  it('formatDuration returns minutes for short durations', () => {
    expect(formatDuration(45)).toBe('45 min');
  });

  it('formatDuration returns hours and minutes for long durations', () => {
    expect(formatDuration(90)).toBe('1h 30min');
  });

  it('levelLabel returns Portuguese labels', () => {
    expect(levelLabel('beginner')).toBe('Iniciante');
    expect(levelLabel('advanced')).toBe('Avançado');
  });
});
