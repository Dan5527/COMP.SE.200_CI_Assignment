import { expect } from '@jest/globals';
import * as matchers from 'jest-extended';

const customMatchers = Object.fromEntries(
  Object.entries(matchers).filter(
    ([key, value]) => key !== '__esModule' && key !== 'default' && typeof value === 'function'
  )
);

expect.extend(customMatchers);