import { expect, describe, test } from '@jest/globals';
import ceil from '../src/ceil.js';

describe('ceil.js — rounding up numeric values and precision (Must)', () => {
  test('rounds positive and negative decimals upward toward positive infinity', () => {
    expect(ceil(4.006)).toBe(5);
    expect(ceil(4.0)).toBe(4);
    expect(ceil(-4.006)).toBe(-4);
    expect(ceil(-4.9)).toBe(-4);
  });

  test('supports positive precision arguments', () => {
    expect(ceil(6.004, 2)).toBe(6.01);
    expect(ceil(60.04, 1)).toBe(60.1);
    expect(ceil(12.34, 0)).toBe(13);
  });

  test('supports negative precision arguments for place-value rounding', () => {
    expect(ceil(6040, -2)).toBe(6100);
    expect(ceil(123, -1)).toBe(130);
    expect(ceil(-123, -1)).toBe(-120);
  });

  test('handles numeric strings and edge values', () => {
    expect(ceil('4.2')).toBe(5);
    expect(ceil('6.004', 2)).toBe(6.01);
    expect(ceil(0)).toBe(0);
    expect(ceil(NaN)).toBeNaN();
  });
});