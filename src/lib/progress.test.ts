// @vitest-environment node
import { describe, expect, test } from 'vitest';
import { currentUnit } from './progress';

const units = [
  { id: 'k1', label: 'Khởi động K1', href: '/khoi-dong/1', slugs: ['a', 'b'] },
  { id: '1', label: 'Tuần 1', href: '/tuan/1', slugs: ['c', 'd'] },
  { id: '2', label: 'Tuần 2', href: '/tuan/2', slugs: ['e'] },
];

describe('currentUnit', () => {
  test('chưa học gì: bắt đầu từ khởi động', () => {
    expect(currentUnit(units, {}).id).toBe('k1');
  });

  test('đã học tuần 2 mà bỏ qua khởi động: không bị kéo về K1', () => {
    expect(currentUnit(units, { '2/e': false, '1/c': true }).id).toBe('1');
    expect(currentUnit(units, { '1/c': true, '1/d': true }).id).toBe('2');
  });

  test('đang dở K1: vẫn là K1', () => {
    expect(currentUnit(units, { 'k1/a': true }).id).toBe('k1');
  });

  test('xong K1: sang tuần 1', () => {
    expect(currentUnit(units, { 'k1/a': true, 'k1/b': true }).id).toBe('1');
  });

  test('xong hết: đơn vị cuối', () => {
    const all = { 'k1/a': true, 'k1/b': true, '1/c': true, '1/d': true, '2/e': true };
    expect(currentUnit(units, all).id).toBe('2');
  });
});
