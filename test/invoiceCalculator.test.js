import { describe, expect, it } from 'vitest';
import { total } from '../src/invoiceCalculator.js';

describe('invoiceCalculator', () => {
  it('adds the VAT to the net price of every unit', () => {
    expect(total(100, 2)).toBeCloseTo(242);
  });

  it('rejects a quantity that is not positive', () => {
    expect(() => total(100, 0)).toThrow('quantity must be positive');
  });
});
