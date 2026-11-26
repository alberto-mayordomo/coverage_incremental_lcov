import { describe, expect, it } from 'vitest';
import { price } from '../src/discountService.js';

describe('discountService', () => {
  it('a regular price has no discount', () => {
    expect(price(50, false, false)).toBe(50);
  });
});
