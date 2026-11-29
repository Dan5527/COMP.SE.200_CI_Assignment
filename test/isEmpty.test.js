import { describe, expect, test } from '@jest/globals';
import isEmpty from '../src/isEmpty.js';

test('returns true for empty strings, null, and undefined', () => {
  expect(isEmpty('')).toBeTrue();
  expect(isEmpty(null)).toBeTrue();
  expect(isEmpty(undefined)).toBeTrue();
});

test('returns true for empty arrays and plain objects', () => {
  expect(isEmpty([])).toBeTrue();
  expect(isEmpty({})).toBeTrue();
});

test('returns false for non-empty values', () => {
  expect(isEmpty('abc')).toBeFalse();
  expect(isEmpty([1])).toBeFalse();
  expect(isEmpty({ a: 1 })).toBeFalse();
});

// TODO: add more