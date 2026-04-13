import { calcBhxh } from './bhxh';
import { getFamilyDeduction } from './constants';
import { calcProgressivePit } from './pit';
import type { SalaryInput, SalaryResult } from './types';

export function grossToNet({
  amount: gross,
  dependents,
  region,
}: SalaryInput): SalaryResult {
  const { bhxhBase, employeeBhxh: bhxh } = calcBhxh(gross, region);
  const deductions = getFamilyDeduction(dependents);
  const incomeBeforeTax = gross - bhxh;
  const taxableIncome = Math.max(0, incomeBeforeTax - deductions);
  const pit = calcProgressivePit(taxableIncome);
  const net = gross - bhxh - pit;

  return {
    gross,
    net,
    bhxh,
    bhxhBase,
    pit,
    taxableIncome,
    deductions,
  };
}

export function netToGross(input: SalaryInput): SalaryResult {
  const targetNet = Math.max(0, input.amount);
  if (targetNet === 0) {
    return grossToNet({ ...input, amount: 0 });
  }

  let low = targetNet;
  let high = targetNet * 2;
  let result = grossToNet({ ...input, amount: high });

  while (result.net < targetNet && high < 500_000_000) {
    high *= 2;
    result = grossToNet({ ...input, amount: high });
  }

  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    result = grossToNet({ ...input, amount: mid });

    if (result.net < targetNet) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return grossToNet({ ...input, amount: low });
}
