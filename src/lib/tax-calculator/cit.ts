import { CIT_RATE } from './constants';
import type { CitInput, CitResult } from './types';

export function calcCit({
  revenue,
  validExpenses,
  invalidExpenses,
}: CitInput): CitResult {
  const taxableProfit = revenue - validExpenses + invalidExpenses;
  const cit =
    taxableProfit > 0 ? Math.round(taxableProfit * CIT_RATE) : 0;

  return {
    taxableProfit,
    cit,
  };
}
