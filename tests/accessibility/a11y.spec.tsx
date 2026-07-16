import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Quiz from '../../src/components/Quiz';
import ProgressBar from '../../src/components/ProgressBar';

describe('Accessibility', () => {
  it('Quiz options are buttons with aria-pressed', () => {
    render(
      <Quiz
        questions={[
          {
            id: 'q1',
            question: 'Test?',
            type: 'single',
            options: [{ id: 'a', text: 'Yes' }],
            correct: ['a'],
            explanation: 'Yes.',
          },
        ]}
      />
    );
    const btn = screen.getByRole('button', { name: 'Yes' });
    expect(btn).toHaveAttribute('aria-pressed');
  });

  it('ProgressBar has ARIA attributes', () => {
    render(<ProgressBar value={50} label="Progresso" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '50');
  });
});
