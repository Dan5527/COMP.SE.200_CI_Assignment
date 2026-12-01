import { describe, expect, test } from '@jest/globals';
import isEmpty from '../src/isEmpty.js';

describe('isEmpty.js — emptiness check for text, lists, and carts (Must)', () => {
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

  test('returns true for numbers, booleans, and non-empty primitives', () => {
    expect(isEmpty(0)).toBeTrue();
    expect(isEmpty(42)).toBeTrue();
    expect(isEmpty(true)).toBeTrue();
    expect(isEmpty(false)).toBeTrue();
  });

  test('handles Map and Set collections', () => {
    expect(isEmpty(new Map())).toBeTrue();
    expect(isEmpty(new Map([['sku-1', 1]]))).toBeFalse();
    expect(isEmpty(new Set())).toBeTrue();
    expect(isEmpty(new Set(['item-a']))).toBeFalse();
  });

  test('handles e-commerce cart, search query, and product list cases', () => {
    const emptyCart = { items: [], subtotal: 0 };
    const activeCart = { items: [{ id: 'p-101', qty: 2 }], subtotal: 39.98 };

    expect(isEmpty('')).toBeTrue();
    expect(isEmpty('wireless mouse')).toBeFalse();
    expect(isEmpty(emptyCart.items)).toBeTrue();
    expect(isEmpty(activeCart.items)).toBeFalse();
    expect(isEmpty(activeCart)).toBeFalse();
  });
});