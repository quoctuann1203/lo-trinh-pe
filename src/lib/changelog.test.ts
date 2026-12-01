// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';

// Quy ước changelog: xem README, mục "Changelog". File bắt đầu bằng _ là mẫu, không kiểm.
const DIR = path.join(process.cwd(), 'changelog');
const entries = readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
const LOAI = ['feat', 'fix', 'docs', 'chore'];

test('có ít nhất một file changelog', () => {
  expect(entries.length).toBeGreaterThan(0);
});

test.each(entries.map((f) => [f] as const))('%s đúng định dạng', (file) => {
  expect(file, 'tên file: YYYY-MM-DD-<ten-ngan>.md, chữ thường, không dấu').toMatch(
    /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(-[a-z0-9]+)*\.md$/,
  );
  const text = readFileSync(path.join(DIR, file), 'utf8');
  const front = /^---\nngay: (\d{4}-\d{2}-\d{2})\nloai: (\w+)\n---\n/.exec(text);
  expect(front, 'thiếu phần đầu ngay/loai giữa hai dòng ---').not.toBeNull();
  const [, ngay, loai] = front!;
  expect(file.startsWith(ngay), 'ngày trong tên file phải trùng dòng ngay').toBe(true);
  expect(Number.isNaN(Date.parse(ngay)), 'ngày không hợp lệ').toBe(false);
  expect(LOAI, `loai phải là ${LOAI.join(', ')}`).toContain(loai);
  expect(text, 'thiếu tiêu đề # ...').toMatch(/^# \S/m);
  for (const part of ['## Đã làm', '## Vì sao', '## Cần biết']) expect(text, `thiếu ${part}`).toContain(part);
  expect(text, 'còn sót chú thích của file mẫu').not.toContain('<!--');
});
