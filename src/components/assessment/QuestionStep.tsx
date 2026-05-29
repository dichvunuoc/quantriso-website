'use client';

import type { AssessmentQuestion } from '@/lib/assessment/types';
import { getAccentClasses } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

const accent = getAccentClasses('assessment');

interface QuestionStepProps {
  questions: AssessmentQuestion[];
  answers: Record<string, string>;
  onAnswer: (questionId: string, value: string) => void;
  categoryLabel: string;
  categoryDescription: string;
}

export default function QuestionStep({
  questions,
  answers,
  onAnswer,
  categoryLabel,
  categoryDescription,
}: QuestionStepProps) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">{categoryLabel}</h3>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">{categoryDescription}</p>
      </div>

      {questions.map((question, qIndex) => (
        <div key={question.id} className="space-y-3">
          <p className="font-medium text-gray-800 dark:text-slate-200">
            {qIndex + 1}. {question.text}
          </p>
          <div className="space-y-2">
            {question.options.map((option) => {
              const selected = answers[question.id] === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onAnswer(question.id, option.value)}
                  className={cn(
                    'w-full text-left px-4 py-3 rounded-lg border transition-all',
                    selected
                      ? `${accent.optionSelected} ring-1 ${accent.ring}`
                      : `border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900/40 ${accent.optionHover} hover:bg-gray-50 dark:hover:bg-slate-800/40`
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
