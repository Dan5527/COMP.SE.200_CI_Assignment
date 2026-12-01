import { describe, expect, test } from '@jest/globals';
import add from '../src/add.js';

describe('add - AI-Assisted Specification & Property-Based Suite', () => {
  describe('Standard numeric equivalence partitions', () => {
    test('adds positive, negative, and mixed-sign integers', () => {
      expect(add(6, 4)).toBe(10);
      expect(add(-6, -4)).toBe(-10);
      expect(add(-6, 4)).toBe(-2);
      expect(add(6, -4)).toBe(2);
    });

    test('adds floating-point values within IEEE 754 precision', () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3, 15);
      expect(add(-1.5, 2.25)).toBe(0.75);
    });
  });

  describe('Algebraic properties (commutativity and identity)', () => {
    test('satisfies commutativity: add(a, b) === add(b, a)', () => {
      const pairs = [
        [3, 7],
        [-12, 5],
        [0, 42],
        [1.25, -3.75],
      ];
      for (const [a, b] of pairs) {
        expect(add(a, b)).toBe(add(b, a));
      }
    });

    test('satisfies additive identity with 0 and preserves -0 when both operands are -0', () => {
      expect(add(15, 0)).toBe(15);
      expect(add(0, 15)).toBe(15);
      expect(Object.is(add(-0, -0), -0)).toBe(true);
      expect(Object.is(add(-0, 0), 0)).toBe(true);
    });
  });

  describe('IEEE 754 special values and overflow boundaries', () => {
    test('handles Infinity, -Infinity, and NaN operands', () => {
      expect(add(Infinity, 1)).toBe(Infinity);
      expect(add(-Infinity, -1)).toBe(-Infinity);
      expect(add(Infinity, Infinity)).toBe(Infinity);
      expect(add(Infinity, -Infinity)).toBeNaN();
      expect(add(NaN, 5)).toBeNaN();
      expect(add(5, NaN)).toBeNaN();
    });

    test('handles Number.MAX_VALUE overflow and Number.MIN_VALUE underflow', () => {
      expect(add(Number.MAX_VALUE, Number.MAX_VALUE)).toBe(Infinity);
      expect(add(Number.MIN_VALUE, Number.MIN_VALUE)).toBe(1e-323);
    });
  });

  describe('createMathOperation default & coercion behavior', () => {
    test('defaults undefined arguments to 0', () => {
      expect(add(undefined, undefined)).toBe(0);
      expect(add(5, undefined)).toBe(5);
      expect(add(undefined, 5)).toBe(5);
    });

    test('concatenates when either argument is a string (lodash createMathOperation behavior)', () => {
      expect(add('6', 4)).toBe('64');
      expect(add(6, '4')).toBe('64');
      expect(add('foo', 'bar')).toBe('foobar');
    });
  });
});