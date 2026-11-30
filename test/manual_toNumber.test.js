import { jest } from '@jest/globals';
import toNumber from '../src/toNumber.js';

describe('toNumber.js Unit Tests (Part 1 - Table C1)', () => {
  test('TN-01: Given a whole input number, should return the same number', () => {
    expect(toNumber(5)).toBe(5);
  });

  test('TN-02: Given an whole input number, should return the same number', () => {
    expect(toNumber(-5)).toBe(-5);
  });

  test('TN-03: Given an whole input number, should return the same number', () => {
    expect(toNumber(0)).toBe(0);
  });

  test('TN-04: Given a floating point input number, should return the same number', () => {
    expect(toNumber(5.5)).toBe(5.5);
  });

  test('TN-05: Given a floating point input number, should return the same number', () => {
    expect(toNumber(-5.5)).toBe(-5.5);
  });

  test('TN-06: Given a floating point input number, should return the same number', () => {
    expect(toNumber(0.0)).toBe(0.0);
  });

  test('TN-07: Given an Object with valueof() method returning value, should return the value', () => {
    const obj = { valueOf: () => 5 };
    expect(toNumber(obj)).toBe(5);
  });

  test('TN-08: Given an Object with valueof() method returning object, should return the object', () => {
    const obj = { valueOf: () => ({ result: 5 }) };
    expect(toNumber(obj)).toBe('[object Object]');
  });

  test('TN-09: Given a symbol containing a whole number, should return NaN', () => {
    expect(toNumber(Symbol('5'))).toBeNaN();
  });

  test('TN-10: Given a symbol containing a floating point number, should return NaN', () => {
    expect(toNumber(Symbol('5.5'))).toBeNaN();
  });

  test('TN-11: Given a string containing a whole number, returns the number', () => {
    expect(toNumber('10')).toBe(10);
  });

  test('TN-12: Given a string containing a floating point number, returns the number', () => {
    expect(toNumber('20.5')).toBe(20.5);
  });

  test('TN-13: Given a string containing hexadecimal, returns the number', () => {
    expect(toNumber('0xFF')).toBe(255);
  });

  test('TN-14: Given a string containing binary, returns the number', () => {
    expect(toNumber('0b00000010')).toBe(2);
  });

  test('TN-15: Given a string containing text characters, returns NaN', () => {
    expect(toNumber('Group56 is the best')).toBeNaN();
  });

  test('TN-16: Given a bool containing false, returns its numeric representation', () => {
    expect(toNumber(false)).toBe(0);
  });

  test('TN-17: Given a bool containing true, returns its numeric representation', () => {
    expect(toNumber(true)).toBe(1);
  });
});