'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CalculatorLayoutProps {
  title: string;
  description?: string;
  input: React.ReactNode;
  output: React.ReactNode;
}

export default function CalculatorLayout({
  title,
  description,
  input,
  output,
}: CalculatorLayoutProps) {
  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
        {description && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <Card className="border-slate-200 dark:border-slate-800/80 shadow-elegant bg-white dark:bg-slate-900/40">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-200">
              Đầu vào
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">{input}</CardContent>
        </Card>

        <Card className="border-amber-200/60 dark:border-amber-900/40 bg-amber-50/20 dark:bg-amber-950/10 shadow-elegant">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold text-amber-700 dark:text-amber-400">
              Kết quả
            </CardTitle>
          </CardHeader>
          <CardContent>{output}</CardContent>
        </Card>
      </div>
    </div>
  );
}
