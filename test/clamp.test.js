import { expect, describe, test } from '@jest/globals';
import clamp from '../src/clamp.js';

describe('clamp.js — stock, quantity, and price range clamping (Must)', () => {
  test('clamps value below lower bound up to lower bound', () => {
    expect(clamp(-10, 0, 100)).toBe(0);
    expect(clamp(1, 5, 20)).toBe(5);
  });

  test('clamps value above upper bound down to upper bound', () => {
    expect(clamp(150, 0, 100)).toBe(100);
    expect(clamp(25.5, 0, 19.99)).toBe(19.99);
  });

  test('keeps value unchanged when strictly inside or equal to bounds', () => {
    expect(clamp(50, 0, 100)).toBe(50);
    expect(clamp(0, 0, 100)).toBe(0);
    expect(clamp(100, 0, 100)).toBe(100);
  });

  test('handles negative and zero boundary values', () => {
    expect(clamp(-5, -10, -1)).toBe(-5);
    expect(clamp(-15, -10, -1)).toBe(-10);
    expect(clamp(0, -10, -1)).toBe(-1);
  });

  test('handles numeric strings and edge values such as 0 or NaN', () => {
    expect(clamp('5', 0, 10)).toBe(5);
    expect(clamp(NaN, 0, 100)).toBeNaN();
  });
});