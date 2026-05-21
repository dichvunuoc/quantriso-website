import type { VatInput, VatResult } from './types';

export function calcVat({
  amount,
  ratePercent,
  includesVat,
}: VatInput): VatResult {
  const rate = Math.max(0, ratePercent) / 100;
  const value = Math.max(0, amount);

  if (rate === 0) {
    return {
      priceBeforeVat: value,
      vatAmount: 0,
      priceAfterVat: value,
    };
  }

  if (includesVat) {
    const priceBeforeVat = Math.round(value / (1 + rate));
    const vatAmount = value - priceBeforeVat;
    return {
      priceBeforeVat,
      vatAmount,
      priceAfterVat: value,
    };
  }

  const vatAmount = Math.round(value * rate);
  return {
    priceBeforeVat: value,
    vatAmount,
    priceAfterVat: value + vatAmount,
  };
}
