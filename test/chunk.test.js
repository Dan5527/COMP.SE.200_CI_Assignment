import { expect, describe, test } from '@jest/globals';
import chunk from '../src/chunk.js';

describe('chunk.js — splitting arrays into fixed-size chunks', () => {
  test('splits an array evenly when length is divisible by chunk size', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([
      ['a', 'b'],
      ['c', 'd'],
    ]);
  });

  test('includes a shorter trailing chunk when length is not divisible by size', () => {
    expect(chunk(['a', 'b', 'c', 'd', 'e'], 2)).toEqual([
      ['a', 'b'],
      ['c', 'd'],
      ['e'],
    ]);
  });

  test('handles empty arrays and sizes larger than or equal to array length', () => {
    expect(chunk([], 3)).toEqual([]);
    expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
    expect(chunk([1, 2], 2)).toEqual([[1, 2]]);
  });

  test('handles non-positive, zero, or omitted chunk sizes', () => {
    expect(chunk(['a', 'b', 'c'], 0)).toEqual([]);
    expect(chunk(['a', 'b', 'c'], -1)).toEqual([]);
    expect(chunk(['a', 'b', 'c'])).toEqual([['a'], ['b'], ['c']]);
  });
});