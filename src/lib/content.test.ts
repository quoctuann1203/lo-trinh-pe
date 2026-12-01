// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { markComments, quizzes, weeks } from './content';

const text = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '_').trim();

describe.each(weeks.map((w) => [w.number, w] as const))('tuần %i', (_n, week) => {
  test('có đúng 8 chủ đề, slug không trùng', () => {
    const slugs = week.topics.map((t) => t.slug);
    expect(slugs).toHaveLength(8);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test.each(week.topics.map((t) => [t.slug, t] as const))(
    'chủ đề %s có file nội dung và video hợp lệ',
    (slug, topic) => {
      const file = path.join(process.cwd(), 'src', 'content', `week-${week.number}`, `${slug}.html`);
      expect(existsSync(file)).toBe(true);
      expect(topic.videos.length).toBeGreaterThan(0);
      for (const v of topic.videos) expect(v.id).toMatch(/^[\w-]{11}$/);
    },
  );

  // Video ngắn trước: người học xem một video giải thích vài phút rồi đọc bài, không phải ngồi qua một tutorial dài.
  test.each(week.topics.map((t) => [t.slug, t] as const))('chủ đề %s mở đầu bằng video giải thích ngắn', (_slug, topic) => {
    const vs = topic.videos;
    expect(vs[0].kind, 'video đầu tiên phải là video giải thích').toBe('giai-thich');
    const firstLong = vs.findIndex((v) => v.kind === 'xem-them');
    if (firstLong >= 0) {
      expect(vs.slice(firstLong).every((v) => v.kind === 'xem-them'), 'video xem thêm phải xếp sau mọi video giải thích').toBe(true);
    }
    const short = vs.filter((v) => v.kind === 'giai-thich');
    for (const v of vs) {
      expect(v.minutes, v.title).toBeGreaterThan(0);
      if (v.kind === 'giai-thich') expect(v.minutes, `${v.title} dài quá 10 phút, cắt đoạn hoặc đổi sang xem thêm`).toBeLessThanOrEqual(10);
      if (v.start !== undefined || v.end !== undefined) {
        expect(Number.isInteger(v.start) && Number.isInteger(v.end), `${v.title}: start và end là số giây nguyên`).toBe(true);
        expect(v.end! - v.start!, v.title).toBeGreaterThan(0);
        expect(Math.abs((v.end! - v.start!) / 60 - v.minutes), `${v.title}: minutes không khớp với đoạn start–end`).toBeLessThanOrEqual(1);
      }
    }
    const total = short.reduce((s, v) => s + v.minutes, 0);
    expect(total, 'tổng video giải thích quá 20 phút').toBeLessThanOrEqual(20);
    expect(new Set(vs.map((v) => `${v.id}-${v.start ?? ''}-${v.end ?? ''}`)).size, 'video trùng').toBe(vs.length);
  });

  // Khung bài chuẩn (xem README, mục "Khung một chủ đề"): mọi chủ đề phải đủ các phần.
  test.each(week.topics.map((t) => [t.slug] as const))('chủ đề %s theo đúng khung bài', (slug) => {
    const html = readFileSync(
      path.join(process.cwd(), 'src', 'content', `week-${week.number}`, `${slug}.html`),
      'utf8',
    );
    expect(html.indexOf('class="tldr"'), 'Trong một câu phải đứng đầu').toBe(5);
    for (const part of [
      '<h2>Vì sao',
      '<h2>Từ khoá cần biết</h2>',
      'class="terms"',
      '<h2>Làm thử',
      '<h2>Bút đỏ',
      '<h2>Tự kiểm tra</h2>',
      '<h2>Câu hỏi phỏng vấn</h2>',
      'class="recap"',
    ]) {
      expect(html, `thiếu ${part}`).toContain(part);
    }
  });

  test('mỗi buổi chỉ trỏ tới chủ đề có thật', () => {
    const slugs = new Set(week.topics.map((t) => t.slug));
    for (const s of week.sessions) for (const r of s.read) expect(slugs.has(r)).toBe(true);
  });

  // Trắc nghiệm: mỗi chủ đề ít nhất 5 câu, đáp án không trùng, có giải thích.
  test('trắc nghiệm chỉ trỏ tới chủ đề có thật', () => {
    const slugs = week.topics.map((t) => t.slug).sort();
    expect(Object.keys(quizzes[week.number] ?? {}).sort()).toEqual(slugs);
  });

  test.each(week.topics.map((t) => [t.slug] as const))('trắc nghiệm của %s đủ câu và hợp lệ', (slug) => {
    const qs = quizzes[week.number][slug];
    expect(qs.length).toBeGreaterThanOrEqual(5);
    expect(new Set(qs.map((q) => text(q.q))).size, 'câu hỏi trùng nhau').toBe(qs.length);
    let longest = 0;
    for (const q of qs) {
      const options = [q.correct, ...q.wrong];
      expect(q.wrong.length, q.q).toBeGreaterThanOrEqual(2);
      expect(q.wrong.length, q.q).toBeLessThanOrEqual(3);
      expect(new Set(options.map(text)).size, `đáp án trùng: ${q.q}`).toBe(options.length);
      for (const s of [q.q, q.explain, ...options]) {
        expect(text(s).length, `chuỗi rỗng trong: ${q.q}`).toBeGreaterThan(0);
        // Dấu < trong code phải viết &lt;, chỉ cho phép vài thẻ nội tuyến.
        expect(s, `thẻ HTML lạ hoặc < chưa escape: ${s}`).not.toMatch(/<(?!\/?(code|strong|em|br)\b)/);
        expect(s, `"Tất cả" hay "Cả A và B" làm đáp án: ${s}`).not.toMatch(/^(Tất cả|Cả [A-D] và)/);
      }
      const lens = options.map((o) => text(o).length);
      if (lens[0] > Math.max(...lens.slice(1))) longest++;
    }
    // Đáp án đúng không được hay là câu dài nhất, nếu không người học đoán theo độ dài.
    expect(longest, 'đáp án đúng dài nhất ở quá nhiều câu').toBeLessThanOrEqual(Math.floor(qs.length * 0.4));
  });

  test('có đủ bốn buổi Thứ Ba, Thứ Năm, Thứ Bảy, Chủ nhật', () => {
    expect(week.sessions.map((s) => s.day)).toEqual(['Thứ Ba', 'Thứ Năm', 'Thứ Bảy', 'Chủ nhật']);
  });
});

describe('markComments', () => {
  test('tô comment trong code, bỏ qua URL', () => {
    const out = markComments("<pre><code>const a = 1; // ghi chú\nfetch('https://x.vn')</code></pre>");
    expect(out).toContain('<span class="c">// ghi chú</span>');
    expect(out).not.toContain('<span class="c">//x.vn');
  });
});
