import { expect, describe, test } from '@jest/globals';
import isLength from '../src/isLength.js';

describe('isLength.js — validating array-like lengths', () => {
  test('returns true for valid non-negative integer lengths within safe integer range', () => {
    expect(isLength(0)).toBe(true);
    expect(isLength(3)).toBe(true);
    expect(isLength(Number.MAX_SAFE_INTEGER)).toBe(true);
  });

  test('returns false for negative numbers, floats, and values exceeding MAX_SAFE_INTEGER', () => {
    expect(isLength(-1)).toBe(false);
    expect(isLength(3.5)).toBe(false);
    expect(isLength(Number.MAX_SAFE_INTEGER + 1)).toBe(false);
    expect(isLength(Infinity)).toBe(false);
  });

  test('returns false for non-number types', () => {
    expect(isLength('3')).toBe(false);
    expect(isLength(null)).toBe(false);
    expect(isLength(undefined)).toBe(false);
    expect(isLength({})).toBe(false);
  });
});