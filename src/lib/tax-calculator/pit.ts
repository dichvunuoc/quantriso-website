import { PIT_BRACKETS_MONTHLY } from './constants';

/** Thuế TNCN lũy tiến trên thu nhập tính thuế (sau giảm trừ). */
export function calcProgressivePit(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;

  let tax = 0;
  let previousLimit = 0;

  for (const bracket of PIT_BRACKETS_MONTHLY) {
    const bracketSize =
      bracket.upTo === Infinity
        ? taxableIncome - previousLimit
        : bracket.upTo - previousLimit;

    if (taxableIncome <= previousLimit) break;

    const taxableInBracket = Math.min(
      taxableIncome - previousLimit,
      bracketSize
    );

    if (taxableInBracket > 0) {
      tax += taxableInBracket * bracket.rate;
    }

    previousLimit = bracket.upTo === Infinity ? taxableIncome : bracket.upTo;
    if (taxableIncome <= bracket.upTo) break;
  }

  return Math.round(tax);
}
