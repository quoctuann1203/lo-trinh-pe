import { describe, expect, test } from 'vitest';
import { choicesFor, shuffle } from './quiz';

const q = { q: 'Câu hỏi', correct: 'Đúng', wrong: ['Sai 1', 'Sai 2', 'Sai 3'], explain: 'Vì vậy' };

describe('choicesFor', () => {
  test('giữ đủ các lựa chọn, đúng một đáp án đúng', () => {
    const c = choicesFor(q, 0);
    expect(c.map((x) => x.html).sort()).toEqual(['Sai 1', 'Sai 2', 'Sai 3', 'Đúng']);
    expect(c.filter((x) => x.correct)).toHaveLength(1);
  });

  test('cùng câu và cùng lượt thì cùng thứ tự, để server và trình duyệt khớp nhau', () => {
    expect(choicesFor(q, 0)).toEqual(choicesFor(q, 0));
  });

  test('đáp án đúng không luôn ở vị trí đầu', () => {
    const positions = new Set(
      Array.from({ length: 20 }, (_, i) => choicesFor({ ...q, q: `Câu ${i}` }, 0).findIndex((x) => x.correct)),
    );
    expect(positions.size).toBeGreaterThan(1);
  });
});

test('shuffle không làm đổi mảng gốc', () => {
  const a = [1, 2, 3, 4];
  shuffle(a, 42);
  expect(a).toEqual([1, 2, 3, 4]);
});
