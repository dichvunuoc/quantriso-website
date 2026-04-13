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
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-800">
              Đầu vào
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">{input}</CardContent>
        </Card>

        <Card className="border-amber-100 bg-amber-50/30 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-800">
              Kết quả
            </CardTitle>
          </CardHeader>
          <CardContent>{output}</CardContent>
        </Card>
      </div>
    </div>
  );
}
