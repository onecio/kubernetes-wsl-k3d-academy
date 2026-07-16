import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Quiz from '../../src/components/Quiz';

const questions = [
  {
    id: 'q1',
    question: 'Qual é a menor unidade?',
    type: 'single' as const,
    options: [
      { id: 'a', text: 'Pod' },
      { id: 'b', text: 'Deployment' },
    ],
    correct: ['a'],
    explanation: 'Pod é a menor unidade.',
  },
];

describe('Quiz', () => {
  it('shows the question and options', () => {
    render(<Quiz questions={questions} />);
    expect(screen.getByText('Qual é a menor unidade?')).toBeInTheDocument();
    expect(screen.getByText('Pod')).toBeInTheDocument();
  });

  it('marks correct answer and shows explanation', () => {
    render(<Quiz questions={questions} />);
    fireEvent.click(screen.getByText('Pod'));
    fireEvent.click(screen.getByText('Verificar'));
    expect(screen.getByText('Resposta correta')).toBeInTheDocument();
  });
});
