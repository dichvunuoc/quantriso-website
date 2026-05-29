'use client';

import { use } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import TaxCalculatorShell from '@/components/tax-calculator/TaxCalculatorShell';

export default function TaxCalculatorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  if (id !== '23') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-header py-12 px-4 text-center transition-colors duration-300">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-slate-100">
          Công cụ tính thuế không khả dụng cho ứng dụng này.
        </h2>
        <Button variant="brand" className="mt-4" asChild>
          <Link href={`/he-sinh-thai/cho-ung-dung/${id}`}>Quay lại</Link>
        </Button>
      </div>
    );
  }

  return <TaxCalculatorShell />;
}
