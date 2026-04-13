export type SalaryRegion = 1 | 2 | 3 | 4;

export interface SalaryInput {
  amount: number;
  dependents: number;
  region: SalaryRegion;
}

export interface SalaryResult {
  gross: number;
  net: number;
  bhxh: number;
  bhxhBase: number;
  pit: number;
  taxableIncome: number;
  deductions: number;
}

export interface BhxhResult {
  salary: number;
  bhxhBase: number;
  employeeBhxh: number;
  employerBhxh: number;
  regionCap: number;
}

export interface VatInput {
  amount: number;
  ratePercent: number;
  includesVat: boolean;
}

export interface VatResult {
  priceBeforeVat: number;
  vatAmount: number;
  priceAfterVat: number;
}

export interface CitInput {
  revenue: number;
  validExpenses: number;
  invalidExpenses: number;
}

export interface CitResult {
  taxableProfit: number;
  cit: number;
}

export interface ProfitAfterTaxInput {
  revenue: number;
  totalCosts: number;
}

export interface ProfitAfterTaxResult {
  profitBeforeTax: number;
  cit: number;
  profitAfterTax: number;
}
