'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppToolShell from '@/components/shared/AppToolShell';
import ChatBubble from '@/components/shared/ChatBubble';
import FormField from '@/components/shared/FormField';
import { getAccentClasses } from '@/lib/design-tokens';
import {
  getAnswerLabel,
  getVisibleQuestions,
  PATENT_QUESTIONS,
} from '@/data/patentQuestions';
import type { AnalyzePatentResponse } from '@/lib/patent/types';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import ChatInput from './ChatInput';
import PatentReportView from './PatentReportView';

const ACCENT_KEY = 'patent' as const;
const accent = getAccentClasses(ACCENT_KEY);

type Step = 'intro' | 'chat' | 'loading' | 'report';

export default function PatentChatWizard() {
  const [step, setStep] = useState<Step>('intro');
  const [contactEmail, setContactEmail] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalyzePatentResponse | null>(null);

  const visibleQuestions = useMemo(
    () => getVisibleQuestions(answers),
    [answers]
  );

  const currentQuestion = visibleQuestions[questionIndex];
  const totalSteps = visibleQuestions.length;
  const progress =
    totalSteps > 0
      ? Math.round(((questionIndex + 1) / totalSteps) * 100)
      : 0;

  const answeredHistory = visibleQuestions.slice(0, questionIndex);

  const handleAnswer = (value: string) => {
    if (!currentQuestion) return;
    setError('');
    const nextAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(nextAnswers);

    const nextVisible = getVisibleQuestions(nextAnswers);
    if (questionIndex >= nextVisible.length - 1) {
      void submitAssessment(nextAnswers);
    } else {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const submitAssessment = async (finalAnswers: Record<string, string>) => {
    setStep('loading');
    setError('');

    try {
      const res = await fetch('/api/patent/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantInfo: {
            applicantName: finalAnswers.applicant_name ?? '',
            applicantType: finalAnswers.applicant_type ?? 'enterprise',
            contactEmail: contactEmail.trim(),
          },
          answers: finalAnswers,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Phân tích thất bại');

      setResult(data);
      setStep('report');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra');
      setStep('chat');
      setQuestionIndex(Math.max(0, visibleQuestions.length - 1));
    }
  };

  const handleBack = () => {
    setError('');
    if (step === 'chat' && questionIndex > 0) {
      setQuestionIndex(questionIndex - 1);
    } else if (step === 'chat' && questionIndex === 0) {
      setStep('intro');
    }
  };

  const handleRestart = () => {
    setStep('intro');
    setAnswers({});
    setQuestionIndex(0);
    setContactEmail('');
    setResult(null);
    setError('');
  };

  return (
    <AppToolShell
      accentKey={ACCENT_KEY}
      title="AI Hỗ trợ đăng ký Sáng chế"
      subtitle="Chuẩn bị hồ sơ & đánh giá khả năng sáng chế — tham khảo"
      maxWidth="3xl"
      scrollKey={step === 'chat' ? `chat-${questionIndex}` : step}
      progress={step === 'chat' ? progress : undefined}
    >
      {step === 'intro' && (
        <div className="space-y-6">
          <div className="text-center py-4">
            <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
              Trợ lý AI sẽ hỏi bạn khoảng {PATENT_QUESTIONS.length} câu về
              giải pháp kỹ thuật, tài liệu hiện có và prior art, sau đó tạo
              báo cáo đánh giá sơ bộ và bản nháp hồ sơ sáng chế.
            </p>
          </div>

          <FormField label="Email liên hệ (tùy chọn)" htmlFor="patent-email">
            <Input
              id="patent-email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="email@congty.vn"
              className={`h-12 ${accent.inputFocus}`}
            />
          </FormField>

          <p className="text-xs text-center text-gray-400">
            Kết quả không thay tư vấn luật sư hoặc đại diện SHTT chính thức.
          </p>

          <div className="flex justify-center">
            <Button
              onClick={() => {
                setStep('chat');
                setQuestionIndex(0);
              }}
              className={`${accent.buttonPrimary} px-8`}
            >
              Bắt đầu
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      )}

      {step === 'chat' && currentQuestion && (
        <div>
          <div className="max-h-[50vh] overflow-y-auto mb-6 pr-1">
            {answeredHistory.map((q) => (
              <div key={q.id}>
                <ChatBubble
                  role="assistant"
                  accentKey={ACCENT_KEY}
                  className="mb-4"
                  content={q.text}
                />
                <ChatBubble
                  role="user"
                  accentKey={ACCENT_KEY}
                  className="mb-4"
                  content={getAnswerLabel(q.id, answers[q.id] ?? '')}
                />
              </div>
            ))}

            <ChatBubble
              role="assistant"
              accentKey={ACCENT_KEY}
              className="mb-4"
              content={currentQuestion.text}
            />
          </div>

          <ChatInput question={currentQuestion} onSubmit={handleAnswer} />

          {error && (
            <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
          )}

          <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
            <Button type="button" variant="outline" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Quay lại
            </Button>
          </div>
        </div>
      )}

      {step === 'loading' && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <Loader2 className={`w-12 h-12 animate-spin ${accent.icon} mb-4`} />
          <p className="font-medium">Đang phân tích hồ sơ sáng chế…</p>
          <p className="text-sm mt-2">AI đang tạo báo cáo sáng chế</p>
        </div>
      )}

      {step === 'report' && result && (
        <PatentReportView result={result} onRestart={handleRestart} />
      )}
    </AppToolShell>
  );
}
