import { CIT_RATE } from './constants';
import type { ProfitAfterTaxInput, ProfitAfterTaxResult } from './types';

export function calcProfitAfterTax({
  revenue,
  totalCosts,
}: ProfitAfterTaxInput): ProfitAfterTaxResult {
  const profitBeforeTax = revenue - totalCosts;
  const cit =
    profitBeforeTax > 0 ? Math.round(profitBeforeTax * CIT_RATE) : 0;
  const profitAfterTax = profitBeforeTax - cit;

  return {
    profitBeforeTax,
    cit,
    profitAfterTax,
  };
}
