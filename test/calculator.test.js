import { describe, expect, it } from 'vitest';
import { add, divide } from '../src/calculator.js';

describe('calculator', () => {
  it('adds', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('divides', () => {
    expect(divide(6, 3)).toBe(2);
    expect(() => divide(1, 0)).toThrow('b is 0');
  });
});
