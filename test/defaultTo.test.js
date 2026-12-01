import { expect, describe, test } from '@jest/globals';
import defaultTo from '../src/defaultTo.js';

describe('defaultTo.js — fallback defaults for missing or NaN values', () => {
  test('returns primary value when defined, non-null, and not NaN', () => {
    expect(defaultTo(1, 10)).toBe(1);
    expect(defaultTo(0, 10)).toBe(0);
    expect(defaultTo('', 'fallback')).toBe('');
    expect(defaultTo(false, true)).toBe(false);
  });

  test('returns default value for undefined, null, and NaN', () => {
    expect(defaultTo(undefined, 10)).toBe(10);
    expect(defaultTo(null, 10)).toBe(10);
    expect(defaultTo(NaN, 10)).toBe(10);
  });

  test('works with strings, objects, and arrays as defaults', () => {
    const fallbackItems = ['default-item'];
    expect(defaultTo(null, 'N/A')).toBe('N/A');
    expect(defaultTo(undefined, fallbackItems)).toBe(fallbackItems);
  });
});