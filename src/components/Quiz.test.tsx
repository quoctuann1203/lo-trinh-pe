import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { Quiz } from './Quiz';

const questions = [
  { q: 'Một cộng một?', correct: 'Hai', wrong: ['Ba', 'Bốn'], explain: 'Vì 1 + 1 = 2.' },
  { q: 'Hai cộng hai?', correct: 'Bốn', wrong: ['Năm', 'Sáu'], explain: 'Vì 2 + 2 = 4.' },
];

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

/** Ô chọn theo nội dung đáp án. Chữ cái A–D có aria-hidden nên không nằm trong tên. */
const choice = (text: string) => screen.getByRole('radio', { name: new RegExp(`^${text}\\b`) });

test('chọn đáp án thì khoá câu và hiện giải thích', () => {
  render(<Quiz questions={questions} saveKey="9/thu" />);
  fireEvent.click(choice('Ba'));
  expect(screen.getByText('Chưa đúng.')).toBeTruthy();
  expect(screen.getByText('Vì 1 + 1 = 2.')).toBeTruthy();
  expect((choice('Hai') as HTMLInputElement).disabled).toBe(true);
});

test('làm hết thì hiện điểm, lưu điểm, và làm lại được', () => {
  render(<Quiz questions={questions} saveKey="9/thu" />);
  fireEvent.click(choice('Hai'));
  fireEvent.click(choice('Năm'));
  expect(screen.getByText('Đúng 1/2 câu.')).toBeTruthy();
  const saved = JSON.parse(window.localStorage.getItem('pe-roadmap-progress-v1') ?? '{}');
  expect(saved.quiz['9/thu']).toEqual({ last: 1, best: 1, total: 2 });

  fireEvent.click(screen.getByText(/Làm lại/));
  expect(screen.queryByText(/Đúng 1\/2 câu/)).toBeNull();
  expect(screen.getByText(/cao nhất 1\/2/)).toBeTruthy();
});
