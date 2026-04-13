import {
  EMPLOYEE_INSURANCE_RATE,
  EMPLOYER_INSURANCE_RATE,
  getBhxhCap,
} from './constants';
import type { BhxhResult, SalaryRegion } from './types';

export function calcBhxhBase(salary: number, region: SalaryRegion): number {
  const cap = getBhxhCap(region);
  return Math.min(Math.max(0, salary), cap);
}

export function calcBhxh(
  salary: number,
  region: SalaryRegion
): BhxhResult {
  const bhxhBase = calcBhxhBase(salary, region);
  const regionCap = getBhxhCap(region);

  return {
    salary,
    bhxhBase,
    employeeBhxh: Math.round(bhxhBase * EMPLOYEE_INSURANCE_RATE),
    employerBhxh: Math.round(bhxhBase * EMPLOYER_INSURANCE_RATE),
    regionCap,
  };
}
