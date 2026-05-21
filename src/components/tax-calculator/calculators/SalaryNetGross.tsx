'use client';

import { useMemo, useState } from 'react';
import CalculatorLayout from '../CalculatorLayout';
import DependentsInput from '../DependentsInput';
import MoneyInput from '../MoneyInput';
import RegionSelect from '../RegionSelect';
import ResultRow from '../ResultRow';
import { netToGross } from '@/lib/tax-calculator/salary';
import type { SalaryRegion } from '@/lib/tax-calculator/types';

export default function SalaryNetGross() {
  const [net, setNet] = useState(21_145_000);
  const [dependents, setDependents] = useState(1);
  const [region, setRegion] = useState<SalaryRegion>(1);

  const result = useMemo(
    () => netToGross({ amount: net, dependents, region }),
    [net, dependents, region]
  );

  return (
    <CalculatorLayout
      title="Tính lương Net → Gross"
      description="Ước tính lương gross cần trả để đạt lương thực nhận mong muốn."
      input={
        <>
          <MoneyInput
            id="net-salary"
            label="Lương net (thực nhận)"
            value={net}
            onChange={setNet}
            placeholder="21.145.000"
          />
          <DependentsInput
            id="net-dependents"
            value={dependents}
            onChange={setDependents}
          />
          <RegionSelect id="net-region" value={region} onChange={setRegion} />
        </>
      }
      output={
        <>
          <ResultRow label="Lương gross ước tính" value={result.gross} highlight />
          <ResultRow label="BHXH (NLĐ 10,5%)" value={result.bhxh} />
          <ResultRow label="Thuế TNCN" value={result.pit} />
          <ResultRow label="Lương thực nhận" value={result.net} muted />
        </>
      }
    />
  );
}
