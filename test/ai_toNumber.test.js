import { describe, expect, test } from '@jest/globals';
import toNumber from '../src/toNumber.js';

describe('toNumber - AI-Assisted White-Box & Branch Coverage Suite', () => {
  describe('Primitive number passthrough (typeof value === "number")', () => {
    test('returns finite integers and floats unchanged', () => {
      expect(toNumber(0)).toBe(0);
      expect(toNumber(42)).toBe(42);
      expect(toNumber(-3.14159)).toBe(-3.14159);
      expect(toNumber(Number.MIN_VALUE)).toBe(5e-324);
      expect(toNumber(Number.MAX_VALUE)).toBe(Number.MAX_VALUE);
    });

    test('preserves negative zero (-0) sign', () => {
      expect(Object.is(toNumber(-0), -0)).toBe(true);
    });

    test('returns Infinity, -Infinity, and NaN directly', () => {
      expect(toNumber(Infinity)).toBe(Infinity);
      expect(toNumber(-Infinity)).toBe(-Infinity);
      expect(toNumber(NaN)).toBeNaN();
    });
  });

  describe('Symbol handling (isSymbol branch)', () => {
    test('returns NaN for Symbol instances and Object-wrapped Symbols', () => {
      expect(toNumber(Symbol('foo'))).toBeNaN();
      expect(toNumber(Symbol.for('bar'))).toBeNaN();
      expect(toNumber(Object(Symbol('wrapped')))).toBeNaN();
    });
  });

  describe('Object coercion & valueOf branches (lines 51-54)', () => {
    test('extracts primitive from object with callable valueOf()', () => {
      expect(toNumber({ valueOf: () => 99 })).toBe(99);
      expect(toNumber({ valueOf: () => '  14.5  ' })).toBe(14.5);
      expect(toNumber(new Number(7))).toBe(7);
      expect(toNumber(new String('0b101'))).toBe(5);
    });

    test('preserves -0 when returned by valueOf() via (value === 0 ? value : +value)', () => {
      const negZeroObj = { valueOf: () => -0 };
      expect(Object.is(toNumber(negZeroObj), -0)).toBe(true);
    });

    test('handles objects where valueOf is not a function (false branch of typeof value.valueOf === "function")', () => {
      expect(toNumber({ valueOf: null })).toBeNaN();
      expect(toNumber({ valueOf: 123 })).toBeNaN();
    });

    // AI-GENERATED FIXTURE DEFECT (documented in test report):
    // The AI originally defined `toString` on the outer object while `valueOf()`
    // returned an empty object `{}` (`valueOf: () => ({}), toString: () => '123.45'`),
    // and erroneously asserted `.toBe(123.45)`. Because `isObject(other)` checks the
    // return value of `valueOf()`, template coercion invokes `other.toString()`
    // ("[object Object]"), yielding NaN—not 123.45.
    test.failing('original AI test: falls back to template string coercion when valueOf() returns another object', () => {
      const returnsNestedObj = {
        valueOf: () => ({ nested: true }),
        toString: () => '123.45',
      };
      expect(toNumber(returnsNestedObj)).toBe(123.45);
    });

    test('fixed test: coerces nested object via its own toString() when valueOf() returns an object', () => {
      const returnsNestedObjWithToString = {
        valueOf: () => ({
          toString: () => '123.45',
        }),
      };
      expect(toNumber(returnsNestedObjWithToString)).toBe(123.45);

      const outerToStringWithEmptyInnerObj = {
        valueOf: () => ({}),
        toString: () => '123.45',
      };
      expect(toNumber(outerToStringWithEmptyInnerObj)).toBeNaN();
    });

    test('throws TypeError for null-prototype objects lacking both valueOf and toString', () => {
      const nullProto = Object.create(null);
      expect(() => toNumber(nullProto)).toThrow(TypeError);
    });

    test('converts Date and Array objects appropriately', () => {
      const date = new Date(1700000000000);
      expect(toNumber(date)).toBe(1700000000000);
      expect(toNumber([])).toBe(0);
      expect(toNumber([42])).toBe(42);
      expect(toNumber([1, 2])).toBeNaN();
    });
  });

  describe('Non-string primitive coercion (typeof value !== "string")', () => {
    test('converts booleans, null, and undefined', () => {
      expect(toNumber(true)).toBe(1);
      expect(toNumber(false)).toBe(0);
      expect(toNumber(null)).toBe(0);
      expect(toNumber(undefined)).toBeNaN();
    });
  });

  describe('String trimming and radix parsing (lines 58-63)', () => {
    test('trims leading and trailing whitespace including tabs and newlines', () => {
      expect(toNumber(' \t\n 256.75 \r\n ')).toBe(256.75);
      expect(toNumber('   ')).toBe(0);
      expect(toNumber('')).toBe(0);
    });

    test('parses valid binary strings (case-insensitive 0b/0B)', () => {
      expect(toNumber('0b1010')).toBe(10);
      expect(toNumber('0B11111111')).toBe(255);
      expect(toNumber('  0b0  ')).toBe(0);
    });

    test('parses valid octal strings (case-insensitive 0o/0O)', () => {
      expect(toNumber('0o755')).toBe(493);
      expect(toNumber('0O10')).toBe(8);
      expect(toNumber('  0o0  ')).toBe(0);
    });

    test('parses valid unsigned hexadecimal strings via unary +', () => {
      expect(toNumber('0x1a')).toBe(26);
      expect(toNumber('0XFF')).toBe(255);
    });

    test('returns NaN for bad signed hexadecimal strings (reIsBadHex branch)', () => {
      expect(toNumber('-0x1a')).toBeNaN();
      expect(toNumber('+0x1a')).toBeNaN();
      expect(toNumber('  -0XFF  ')).toBeNaN();
    });

    test('handles scientific notation and non-numeric strings', () => {
      expect(toNumber('1e3')).toBe(1000);
      expect(toNumber('-2.5e-2')).toBe(-0.025);
      expect(toNumber('Infinity')).toBe(Infinity);
      expect(toNumber('-Infinity')).toBe(-Infinity);
      expect(toNumber('abc')).toBeNaN();
      expect(toNumber('12px')).toBeNaN();
    });
  });
});