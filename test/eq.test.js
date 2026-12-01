import { expect, describe, test } from '@jest/globals';
import eq from '../src/eq.js';

describe('eq.js — value equality for matching rules (Must)', () => {
  test('returns true for identical primitives and same object/array references', () => {
    const product = { name: 'Laptop', price: 999 };
    const items = ['a', 'b'];

    expect(eq(product, product)).toBe(true);
    expect(eq(items, items)).toBe(true);
    expect(eq('Laptop', 'Laptop')).toBe(true);
    expect(eq(42, 42)).toBe(true);
    expect(eq(true, true)).toBe(true);
  });

  test('returns false for distinct objects or arrays with matching content', () => {
    expect(eq({ name: 'Laptop' }, { name: 'Laptop' })).toBe(false);
    expect(eq([1, 2, 3], [1, 2, 3])).toBe(false);
  });

  test('handles SameValueZero edge cases including NaN and +0 vs -0', () => {
    expect(eq(NaN, NaN)).toBe(true);
    expect(eq(0, -0)).toBe(true);
    expect(eq(-0, 0)).toBe(true);
  });

  test('handles null, undefined, and cross-type comparisons', () => {
    expect(eq(null, null)).toBe(true);
    expect(eq(undefined, undefined)).toBe(true);
    expect(eq(null, undefined)).toBe(false);
    expect(eq('42', 42)).toBe(false);
    expect(eq(true, 1)).toBe(false);
  });
});