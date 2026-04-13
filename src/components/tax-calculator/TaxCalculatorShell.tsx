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
      contentClassName="p-0"
      belowHeader={
        <div className="border-b border-gray-200 overflow-x-auto">
          <div className="flex min-w-max px-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors',
                  activeTab === tab.id
                    ? `border-amber-500 ${accent.text}`
                    : 'border-transparent text-gray-500 hover:text-gray-700'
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
