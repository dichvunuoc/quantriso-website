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
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-100 dark:bg-violet-950/40 rounded-2xl mb-4">
          <FileText className="w-8 h-8 text-violet-600 dark:text-violet-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          Báo cáo nháp Patent
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Kết quả tham khảo — không thay tư vấn luật sư hoặc đại diện sở hữu trí tuệ.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-gradient-to-br from-violet-50 dark:from-violet-950/20 to-white dark:to-slate-900/60 p-6 text-center shadow-elegant">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 font-medium">Điểm khả năng đăng ký (sơ bộ)</p>
            <p className="text-5xl font-bold text-violet-750 dark:text-violet-400">
              {analysis.eligibilityScore}
              <span className="text-2xl text-slate-400 dark:text-slate-500">/100</span>
            </p>
            <Badge className={`mt-3 ${levelClass} border`}>
              Mức {LEVEL_LABELS[analysis.eligibilityLevel]}
            </Badge>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 p-5 bg-white dark:bg-slate-900/40 shadow-elegant">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-3 text-base">Tóm tắt</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-medium">
              {analysis.executiveSummary}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 p-5 bg-white dark:bg-slate-900/40 space-y-4 shadow-elegant">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Phân tích 3 tiêu chí</h3>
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
              <div key={title} className="border-b border-slate-100 dark:border-slate-800/60 pb-3 last:border-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-slate-850 dark:text-slate-200 text-sm">{title}</span>
                  <span className="text-xs font-semibold text-violet-700 dark:text-violet-400">
                    {crit.score}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{crit.analysis}</p>
              </div>
            ))}
          </div>

          {scoring.flags.length > 0 && (
            <div className="rounded-xl border border-amber-250 dark:border-amber-900/40 bg-amber-50/20 dark:bg-amber-950/10 p-5">
              <h3 className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-2 mb-2 text-sm md:text-base">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                Rủi ro / Lưu ý
              </h3>
              <ul className="text-sm text-slate-700 dark:text-slate-350 space-y-1 list-disc pl-5 font-medium">
                {analysis.risks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 p-5 bg-white dark:bg-slate-900/40 shadow-elegant">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-4 text-base">
              <ListChecks className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              Checklist hồ sơ
            </h3>
            <ul className="space-y-3">
              {analysis.documentChecklist.map((doc, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm border-b border-slate-100 dark:border-slate-850 pb-3 last:border-0"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${doc.required ? 'text-violet-600 dark:text-violet-400' : 'text-slate-300 dark:text-slate-650'}`}
                  />
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      {doc.item}
                      {doc.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed font-medium">{doc.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 p-5 bg-white dark:bg-slate-900/40 space-y-4 shadow-elegant">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Bản nháp hồ sơ</h3>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-1 tracking-wider">
                Tiêu đề đề xuất
              </p>
              <p className="text-sm text-slate-800 dark:text-slate-200 font-semibold">
                {analysis.draftReport.titleSuggestion}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-1 tracking-wider">
                Tóm tắt (Abstract)
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
                {analysis.draftReport.abstractDraft}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-1 tracking-wider">
                Khung Claims
              </p>
              <ul className="text-sm text-slate-700 dark:text-slate-355 list-disc pl-5 space-y-1 font-medium leading-relaxed">
                {analysis.draftReport.claimsOutline.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-1 tracking-wider">
                Mục lục mô tả chi tiết
              </p>
              <ul className="text-sm text-slate-700 dark:text-slate-355 list-disc pl-5 space-y-1 font-medium leading-relaxed">
                {analysis.draftReport.descriptionOutline.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-1 tracking-wider">
                Bước tiếp theo
              </p>
              <ul className="text-sm text-slate-700 dark:text-slate-355 list-disc pl-5 space-y-1 font-medium leading-relaxed">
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
          className="text-sm text-violet-600 dark:text-violet-400 hover:text-violet-850 dark:hover:text-violet-300 font-bold transition-colors cursor-pointer"
        >
          Bắt đầu đánh giá mới
        </button>
      </div>
    </div>
  );
}
