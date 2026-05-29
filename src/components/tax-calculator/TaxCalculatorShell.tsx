'use client';

import { useState } from 'react';
import AppToolShell from '@/components/shared/AppToolShell';
import { cn } from '@/lib/utils';
import { getAccentClasses } from '@/lib/design-tokens';
import SalaryGrossNet from './calculators/SalaryGrossNet';
import SalaryNetGross from './calculators/SalaryNetGross';
import BhxhCalculator from './calculators/BhxhCalculator';
import VatCalculator from './calculators/VatCalculator';
import CitCalculator from './calculators/CitCalculator';
import ProfitAfterTaxCalculator from './calculators/ProfitAfterTax';
import InvoiceVatCalculator from './calculators/InvoiceVatCalculator';

const accent = getAccentClasses('tax');

const TABS = [
  { id: 'gross-net', label: 'Lương gross → Net' },
  { id: 'net-gross', label: 'Lương Net → Gross' },
  { id: 'bhxh', label: 'BHXH' },
  { id: 'vat', label: 'VAT' },
  { id: 'cit', label: 'TNDN' },
  { id: 'profit', label: 'LN sau thuế' },
  { id: 'invoice', label: 'Hóa đơn VAT' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function TaxCalculatorShell() {
  const [activeTab, setActiveTab] = useState<TabId>('gross-net');

  return (
    <AppToolShell
      accentKey="tax"
      title="Công cụ tính thuế"
      subtitle="Công cụ tính nhanh — tham khảo, không thay tư vấn thuế chuyên nghiệp"
      maxWidth="6xl"
      scrollKey={activeTab}
      belowHeader={
        <div className="border-b border-slate-150 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-900/20">
          <div className="flex min-w-max px-4 py-2.5 gap-1.5">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-4 py-2 text-sm font-bold rounded-xl whitespace-nowrap transition-all duration-250 cursor-pointer',
                  activeTab === tab.id
                    ? 'bg-amber-500 dark:bg-amber-600 text-white shadow-sm shadow-amber-500/20'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <div className="p-6">
        {activeTab === 'gross-net' && <SalaryGrossNet />}
        {activeTab === 'net-gross' && <SalaryNetGross />}
        {activeTab === 'bhxh' && <BhxhCalculator />}
        {activeTab === 'vat' && <VatCalculator />}
        {activeTab === 'cit' && <CitCalculator />}
        {activeTab === 'profit' && <ProfitAfterTaxCalculator />}
        {activeTab === 'invoice' && <InvoiceVatCalculator />}
      </div>
    </AppToolShell>
  );
}
