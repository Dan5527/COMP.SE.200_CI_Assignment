import { expect, describe, test } from '@jest/globals';
import upperFirst from '../src/upperFirst.js';

describe('upperFirst.js — capitalizing the first character of a string', () => {
  test('capitalizes the first character of lowercase strings while preserving remaining characters', () => {
    expect(upperFirst('fred')).toBe('Fred');
    expect(upperFirst('hello world')).toBe('Hello world');
    expect(upperFirst('camelCase')).toBe('CamelCase');
  });

  test('leaves already capitalized or uppercase-leading strings intact', () => {
    expect(upperFirst('FRED')).toBe('FRED');
    expect(upperFirst('Already Capitalized')).toBe('Already Capitalized');
  });

  test('handles empty strings, leading spaces, symbols, and non-string inputs', () => {
    expect(upperFirst('')).toBe('');
    expect(upperFirst(' fred')).toBe(' fred');
    expect(upperFirst('123abc')).toBe('123abc');
    expect(upperFirst(null)).toBe('');
    expect(upperFirst(undefined)).toBe('');
  });
});