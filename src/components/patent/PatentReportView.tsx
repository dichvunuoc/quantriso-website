'use client';

import { Badge } from '@/components/ui/badge';
import type { AnalyzePatentResponse } from '@/lib/patent/types';
import { CheckCircle2, AlertTriangle, FileText, ListChecks } from 'lucide-react';

interface PatentReportViewProps {
  result: AnalyzePatentResponse;
  onRestart: () => void;
}

const LEVEL_STYLES = {
  cao: 'bg-green-100 text-green-800 border-green-200',
  trung_binh: 'bg-amber-100 text-amber-800 border-amber-200',
  thap: 'bg-red-100 text-red-800 border-red-200',
};

const LEVEL_LABELS = {
  cao: 'Cao',
  trung_binh: 'Trung bình',
  thap: 'Thấp',
};

export default function PatentReportView({
  result,
  onRestart,
}: PatentReportViewProps) {
  const { analysis, scoring } = result;
  const levelClass = LEVEL_STYLES[analysis.eligibilityLevel];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-100 rounded-2xl mb-4">
          <FileText className="w-8 h-8 text-violet-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Báo cáo nháp Patent
        </h2>
        <p className="text-sm text-gray-500 max-w-lg mx-auto">
          Kết quả tham khảo — không thay tư vấn luật sư hoặc đại diện sở hữu trí tuệ.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-6 text-center">
            <p className="text-sm text-gray-600 mb-2">Điểm khả năng đăng ký (sơ bộ)</p>
            <p className="text-5xl font-bold text-violet-700">
              {analysis.eligibilityScore}
              <span className="text-2xl text-gray-400">/100</span>
            </p>
            <Badge className={`mt-3 ${levelClass} border`}>
              Mức {LEVEL_LABELS[analysis.eligibilityLevel]}
            </Badge>
          </div>

          <div className="rounded-xl border border-gray-200 p-5 bg-white">
            <h3 className="font-semibold text-gray-900 mb-3">Tóm tắt</h3>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              {analysis.executiveSummary}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 p-5 bg-white space-y-4">
            <h3 className="font-semibold text-gray-900">Phân tích 3 tiêu chí</h3>
            {(
              [
                ['Tính mới', analysis.patentability.tinh_moi],
                ['Tính sáng tạo', analysis.patentability.sang_kien],
                [
                  'Áp dụng công nghiệp',
                  analysis.patentability.ap_dung_cong_nghiep,
                ],
              ] as const
            ).map(([title, crit]) => (
              <div key={title} className="border-b border-gray-100 pb-3 last:border-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-gray-800 text-sm">{title}</span>
                  <span className="text-xs font-semibold text-violet-700">
                    {crit.score}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{crit.analysis}</p>
              </div>
            ))}
          </div>

          {scoring.flags.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="font-semibold text-amber-900 flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4" />
                Rủi ro / Lưu ý
              </h3>
              <ul className="text-sm text-amber-900 space-y-1 list-disc pl-5">
                {analysis.risks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 p-5 bg-white">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
              <ListChecks className="w-5 h-5 text-violet-600" />
              Checklist hồ sơ
            </h3>
            <ul className="space-y-3">
              {analysis.documentChecklist.map((doc, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm border-b border-gray-50 pb-3 last:border-0"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${doc.required ? 'text-violet-600' : 'text-gray-300'}`}
                  />
                  <div>
                    <p className="font-medium text-gray-800">
                      {doc.item}
                      {doc.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{doc.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-gray-200 p-5 bg-white space-y-4">
            <h3 className="font-semibold text-gray-900">Bản nháp hồ sơ</h3>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                Tiêu đề đề xuất
              </p>
              <p className="text-sm text-gray-800">
                {analysis.draftReport.titleSuggestion}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                Tóm tắt (Abstract)
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {analysis.draftReport.abstractDraft}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                Khung Claims
              </p>
              <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
                {analysis.draftReport.claimsOutline.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                Mục lục mô tả chi tiết
              </p>
              <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
                {analysis.draftReport.descriptionOutline.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                Bước tiếp theo
              </p>
              <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
                {analysis.draftReport.nextSteps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button
          type="button"
          onClick={onRestart}
          className="text-sm text-violet-600 hover:text-violet-800 font-medium"
        >
          Bắt đầu đánh giá mới
        </button>
      </div>
    </div>
  );
}
