import { ASSESSMENT_QUESTIONS } from '@/data/assessmentQuestions';
import { getIndustryBenchmark } from '@/data/industryBenchmarks';
import { getMaturityLevel } from './maturity';
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  type AssessmentCategory,
  type CategoryScore,
  type ScoringResult,
  type Weakness,
} from './types';

function getQuestionMaxScore(questionId: string): number {
  const question = ASSESSMENT_QUESTIONS.find((q) => q.id === questionId);
  if (!question) return 0;
  return Math.max(...question.options.map((o) => o.score), 0);
}

function calculateCategoryScore(
  category: AssessmentCategory,
  answers: Record<string, string>
): CategoryScore {
  const questions = ASSESSMENT_QUESTIONS.filter((q) => q.category === category);
  let rawScore = 0;
  let maxScore = 0;

  for (const question of questions) {
    const weight = question.weight ?? 1;
    const answer = answers[question.id];
    const option = question.options.find((o) => o.value === answer);
    const questionMax = getQuestionMaxScore(question.id);

    maxScore += questionMax * weight;
    rawScore += (option?.score ?? 0) * weight;
  }

  const normalizedScore = maxScore > 0 ? Math.round((rawScore / maxScore) * 100) : 0;
  const clampedScore = Math.max(0, Math.min(100, normalizedScore));

  return {
    category,
    label: CATEGORY_LABELS[category],
    score: clampedScore,
    maxScore: 100,
  };
}

function findWeaknesses(categoryScores: CategoryScore[]): Weakness[] {
  const sorted = [...categoryScores].sort((a, b) => a.score - b.score);

  return sorted.slice(0, 3).map((cs) => {
    const questions = ASSESSMENT_QUESTIONS.filter((q) => q.category === cs.category);
    const lowestQuestion = questions.reduce(
      (lowest, q) => {
        const max = getQuestionMaxScore(q.id);
        return max < lowest.max ? { question: q, max } : lowest;
      },
      { question: questions[0], max: Infinity }
    );

    return {
      area: cs.label,
      category: cs.category,
      score: cs.score,
      description: `Nhóm "${cs.label}" đạt ${cs.score}/100 — cần ưu tiên cải thiện ${lowestQuestion.question?.text.toLowerCase() ?? 'các hạng mục trong nhóm này'}.`,
    };
  });
}

export function calculateScores(
  answers: Record<string, string>,
  industry: string
): ScoringResult {
  const categoryScores = CATEGORY_ORDER.map((cat) =>
    calculateCategoryScore(cat, answers)
  );

  const overallScore = Math.round(
    categoryScores.reduce((sum, cs) => sum + cs.score, 0) / categoryScores.length
  );

  const industryAverage = getIndustryBenchmark(industry);

  return {
    overallScore,
    categoryScores,
    maturity: getMaturityLevel(overallScore),
    weaknesses: findWeaknesses(categoryScores),
    benchmark: {
      industryAverage,
      delta: overallScore - industryAverage,
    },
  };
}

export function getAnswerLabels(answers: Record<string, string>): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const [questionId, value] of Object.entries(answers)) {
    const question = ASSESSMENT_QUESTIONS.find((q) => q.id === questionId);
    const option = question?.options.find((o) => o.value === value);
    if (question && option) {
      labels[question.text] = option.label;
    }
  }
  return labels;
}
