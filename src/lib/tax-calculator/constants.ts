import type { SalaryRegion } from './types';

/** Giảm trừ gia cảnh bản thân (VND/tháng) — 2025 */
export const PERSONAL_DEDUCTION = 11_000_000;

/** Giảm trừ mỗi người phụ thuộc (VND/tháng) — 2025 */
export const DEPENDENT_DEDUCTION = 4_400_000;

/** BHXH + BHYT + BHTN người lao động */
export const EMPLOYEE_INSURANCE_RATE = 0.105;

/** BHXH + BHYT + BHTN người sử dụng lao động (tham khảo) */
export const EMPLOYER_INSURANCE_RATE = 0.215;

/** Thuế suất TNDN */
export const CIT_RATE = 0.2;

/** Hệ số trần đóng BHXH so với lương tối thiểu vùng */
export const BHXH_CAP_MULTIPLIER = 20;

/** Lương tối thiểu vùng (VND/tháng) — áp dụng 2025 */
export const REGION_MIN_WAGE: Record<SalaryRegion, number> = {
  1: 4_960_000,
  2: 4_410_000,
  3: 3_860_000,
  4: 3_450_000,
};

export const REGION_LABELS: Record<SalaryRegion, string> = {
  1: 'Vùng I',
  2: 'Vùng II',
  3: 'Vùng III',
  4: 'Vùng IV',
};

export const VAT_RATE_OPTIONS = [0, 5, 8, 10] as const;

/**
 * Bậc thuế TNCN lũy tiến từng phần (thu nhập/tháng).
 * Khớp biểu thuế 7 bậc hiện hành (đơn vị: triệu VND).
 */
export const PIT_BRACKETS_MONTHLY: { upTo: number; rate: number }[] = [
  { upTo: 5_000_000, rate: 0.05 },
  { upTo: 10_000_000, rate: 0.1 },
  { upTo: 18_000_000, rate: 0.15 },
  { upTo: 32_000_000, rate: 0.2 },
  { upTo: 52_000_000, rate: 0.25 },
  { upTo: 80_000_000, rate: 0.3 },
  { upTo: Infinity, rate: 0.35 },
];

export function getBhxhCap(region: SalaryRegion): number {
  return REGION_MIN_WAGE[region] * BHXH_CAP_MULTIPLIER;
}

export function getFamilyDeduction(dependents: number): number {
  return PERSONAL_DEDUCTION + Math.max(0, dependents) * DEPENDENT_DEDUCTION;
}
