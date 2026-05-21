'use client';

import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import FormField from '@/components/shared/FormField';
import {
  INDUSTRIES,
  EMPLOYEE_RANGES,
  REVENUE_RANGES,
} from '@/data/assessmentQuestions';
import type { CompanyInfo } from '@/lib/assessment/types';

interface CompanyInfoStepProps {
  data: CompanyInfo;
  onChange: (data: CompanyInfo) => void;
}

export default function CompanyInfoStep({ data, onChange }: CompanyInfoStepProps) {
  const update = (field: keyof CompanyInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-5">
      <FormField label="Tên công ty" htmlFor="companyName" required>
        <Input
          id="companyName"
          value={data.companyName}
          onChange={(e) => update('companyName', e.target.value)}
          placeholder="VD: Công ty TNHH ABC"
          className="h-12"
        />
      </FormField>

      <FormField label="Ngành nghề" htmlFor="industry" required>
        <Select
          id="industry"
          value={data.industry}
          onChange={(e) => update('industry', e.target.value)}
          className="h-12"
        >
          <option value="">Chọn ngành</option>
          {INDUSTRIES.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </Select>
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Quy mô nhân sự" htmlFor="employeeCount" required>
          <Select
            id="employeeCount"
            value={data.employeeCount}
            onChange={(e) => update('employeeCount', e.target.value)}
            className="h-12"
          >
            <option value="">Chọn quy mô</option>
            {EMPLOYEE_RANGES.map((r) => (
              <option key={r} value={r}>
                {r} nhân viên
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Doanh thu/năm" htmlFor="revenue" required>
          <Select
            id="revenue"
            value={data.revenue}
            onChange={(e) => update('revenue', e.target.value)}
            className="h-12"
          >
            <option value="">Chọn doanh thu</option>
            {REVENUE_RANGES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Thách thức hiện tại (tùy chọn)" htmlFor="painPoints">
        <Textarea
          id="painPoints"
          value={data.painPoints}
          onChange={(e) => update('painPoints', e.target.value)}
          placeholder="VD: Quy trình thủ công nhiều, dữ liệu rời rạc, chưa có CRM..."
          className="min-h-[100px]"
        />
      </FormField>
    </div>
  );
}
