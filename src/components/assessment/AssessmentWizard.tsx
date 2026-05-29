'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import AppToolShell from '@/components/shared/AppToolShell';
import { getAccentClasses } from '@/lib/design-tokens';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Loader2,
  CheckCircle,
} from 'lucide-react';
import CompanyInfoStep from './CompanyInfoStep';
import QuestionStep from './QuestionStep';
import ResultsDashboard from './ResultsDashboard';
import {
  ASSESSMENT_CATEGORIES,
  getQuestionsByCategory,
} from '@/data/assessmentQuestions';
import type {
  AIAnalysis,
  CompanyInfo,
  ScoringResult,
  SubmitAssessmentResponse,
} from '@/lib/assessment/types';

type Step = 'intro' | 'company' | `category-${number}` | 'loading' | 'results';

const ACCENT_KEY = 'assessment' as const;
const accent = getAccentClasses(ACCENT_KEY);

const EMPTY_COMPANY: CompanyInfo = {
  companyName: '',
  industry: '',
  employeeCount: '',
  revenue: '',
  painPoints: '',
};

export default function AssessmentWizard() {
  const [step, setStep] = useState<Step>('intro');
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(EMPTY_COMPANY);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [result, setResult] = useState<SubmitAssessmentResponse | null>(null);

  const totalSteps = 1 + ASSESSMENT_CATEGORIES.length;
  const currentStepIndex = (() => {
    if (step === 'intro') return 0;
    if (step === 'company') return 1;
    if (step.startsWith('category-')) return 2 + parseInt(step.split('-')[1]);
    return totalSteps;
  })();

  const progress = Math.round((currentStepIndex / totalSteps) * 100);

  const validateCompany = (): boolean => {
    if (!companyInfo.companyName.trim()) {
      setError('Vui lòng nhập tên công ty');
      return false;
    }
    if (!companyInfo.industry) {
      setError('Vui lòng chọn ngành nghề');
      return false;
    }
    if (!companyInfo.employeeCount) {
      setError('Vui lòng chọn quy mô nhân sự');
      return false;
    }
    if (!companyInfo.revenue) {
      setError('Vui lòng chọn doanh thu');
      return false;
    }
    return true;
  };

  const validateCategory = (catIndex: number): boolean => {
    const category = ASSESSMENT_CATEGORIES[catIndex];
    const questions = getQuestionsByCategory(category.id);
    const unanswered = questions.filter((q) => !answers[q.id]);
    if (unanswered.length > 0) {
      setError(`Vui lòng trả lời đủ ${unanswered.length} câu hỏi còn lại`);
      return false;
    }
    return true;
  };

  const handleNext = async () => {
    setError('');

    if (step === 'intro') {
      setStep('company');
      return;
    }

    if (step === 'company') {
      if (!validateCompany()) return;
      setStep('category-0');
      return;
    }

    if (step.startsWith('category-')) {
      const catIndex = parseInt(step.split('-')[1]);
      if (!validateCategory(catIndex)) return;

      if (catIndex < ASSESSMENT_CATEGORIES.length - 1) {
        setStep(`category-${catIndex + 1}` as Step);
        return;
      }

      setStep('loading');
      try {
        const res = await fetch('/api/assessment/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ companyInfo, answers }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Submit failed');
        setResult(data);
        setStep('results');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra');
        setStep(`category-${catIndex}` as Step);
      }
    }
  };

  const handleBack = () => {
    setError('');
    if (step === 'company') setStep('intro');
    else if (step.startsWith('category-')) {
      const catIndex = parseInt(step.split('-')[1]);
      if (catIndex === 0) setStep('company');
      else setStep(`category-${catIndex - 1}` as Step);
    }
  };

  const canGoBack = step !== 'intro' && step !== 'loading' && step !== 'results';

  const showProgress =
    step !== 'intro' && step !== 'loading' && step !== 'results';

  return (
    <AppToolShell
      accentKey={ACCENT_KEY}
      title="AI Assessment Năng lực Công nghệ"
      subtitle="Đánh giá mức trưởng thành số hóa doanh nghiệp — ~10 phút"
      maxWidth="4xl"
      scrollKey={step}
      progress={showProgress ? progress : undefined}
      footer={
        step !== 'loading' && step !== 'results' ? (
          <div className="px-6 md:px-8 pb-6 flex justify-between gap-4 border-t border-gray-100 dark:border-slate-800/60 pt-4">
            {canGoBack ? (
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Quay lại
              </Button>
            ) : (
              <div />
            )}
            <Button onClick={handleNext} className={accent.buttonPrimary}>
              {step === 'intro'
                ? 'Bắt đầu đánh giá'
                : step.startsWith('category-') &&
                    parseInt(step.split('-')[1]) ===
                      ASSESSMENT_CATEGORIES.length - 1
                  ? 'Xem kết quả'
                  : 'Tiếp theo'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        ) : undefined
      }
    >
      {step === 'intro' && (
        <div className="space-y-6">
          <div className="text-center py-4">
            <div
              className={`w-20 h-20 ${accent.bgLight} rounded-2xl flex items-center justify-center mx-auto mb-4`}
            >
              <BarChart3 className={`w-10 h-10 ${accent.icon}`} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">
              Khám phá mức trưởng thành số của doanh nghiệp bạn
            </h2>
            <p className="text-gray-600 dark:text-slate-400 max-w-lg mx-auto">
              Bài đánh giá miễn phí gồm 22 câu hỏi chia thành 5 nhóm tiêu chí.
              Nhận điểm số, biểu đồ radar, roadmap 6 tháng và báo cáo PDF chi tiết.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-3">
            {ASSESSMENT_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="text-center p-4 bg-gray-50 dark:bg-slate-900/40 rounded-xl border border-gray-100 dark:border-slate-800/60"
              >
                <p className="text-sm font-semibold text-gray-800 dark:text-slate-200">{cat.label}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{cat.description}</p>
              </div>
            ))}
          </div>

          <div className={`${accent.bgLight} rounded-xl p-4 text-sm ${accent.text}`}>
            <p className="font-medium mb-2">Bạn sẽ nhận được:</p>
            <ul className="space-y-1">
              {[
                'Điểm năng lực công nghệ tổng thể (0–100)',
                'Biểu đồ radar 5 nhóm + so sánh benchmark ngành',
                'Mức trưởng thành số (Level 1–5)',
                '3 điểm yếu chính + roadmap cải thiện 6 tháng',
                'Đề xuất công cụ và dịch vụ phù hợp',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle className={`w-4 h-4 ${accent.icon} shrink-0`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {step === 'company' && (
        <CompanyInfoStep data={companyInfo} onChange={setCompanyInfo} />
      )}

      {step.startsWith('category-') &&
        (() => {
          const catIndex = parseInt(step.split('-')[1]);
          const category = ASSESSMENT_CATEGORIES[catIndex];
          return (
            <QuestionStep
              questions={getQuestionsByCategory(category.id)}
              answers={answers}
              onAnswer={(qId, val) =>
                setAnswers((prev) => ({ ...prev, [qId]: val }))
              }
              categoryLabel={category.label}
              categoryDescription={category.description}
            />
          );
        })()}

      {step === 'loading' && (
        <div className="py-20 text-center space-y-4">
          <Loader2 className={`w-12 h-12 animate-spin ${accent.icon} mx-auto`} />
          <p className="font-medium text-gray-700 dark:text-slate-300">Đang phân tích kết quả...</p>
          <p className="text-sm text-gray-500 dark:text-slate-400">
            Đang phân tích và tính điểm, AI đang viết tóm tắt điều hành
          </p>
        </div>
      )}

      {step === 'results' && result && (
        <ResultsDashboard
          assessmentId={result.assessmentId}
          scoring={result.scoring}
          analysis={result.analysis}
          companyName={companyInfo.companyName}
        />
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm rounded-lg border border-red-100 dark:border-red-900/40">
          {error}
        </div>
      )}
    </AppToolShell>
  );
}
