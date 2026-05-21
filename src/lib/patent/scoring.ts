import { getAnswerLabel } from '@/data/patentQuestions';
import type {
  EligibilityLevel,
  PatentIntake,
  PatentScoringResult,
} from './types';

function scoreToLevel(score: number): EligibilityLevel {
  if (score >= 70) return 'cao';
  if (score >= 45) return 'trung_binh';
  return 'thap';
}

export function calculatePatentScore(intake: PatentIntake): PatentScoringResult {
  let score = 50;
  const flags: string[] = [];
  const a = intake.answers;

  switch (a.prior_art_known) {
    case 'none':
      score += 15;
      break;
    case 'some':
      score += 5;
      flags.push('Cần tra cứu prior art kỹ hơn trước khi nộp đơn.');
      break;
    case 'many':
      score -= 15;
      flags.push('Nhiều prior art tương tự — rủi ro về tính mới và tính sáng tạo cao.');
      break;
  }

  switch (a.public_disclosure) {
    case 'no':
      score += 10;
      break;
    case 'yes_recent':
      score -= 5;
      flags.push('Đã công bố gần đây — cần đánh giá quyền ưu tiên và thời hạn 12 tháng.');
      break;
    case 'yes_old':
      score -= 25;
      flags.push('Đã công bố >12 tháng — có thể ảnh hưởng tính mới (cần tư vấn luật sư).');
      break;
  }

  switch (a.industrial_applicability) {
    case 'yes_clear':
      score += 15;
      break;
    case 'yes_theoretical':
      score += 5;
      break;
    case 'uncertain':
      score -= 10;
      flags.push('Khả năng áp dụng công nghiệp chưa rõ — cần bổ sung bằng chứng thực nghiệm.');
      break;
  }

  switch (a.documents_ready) {
    case 'full':
      score += 15;
      break;
    case 'partial':
      score += 5;
      break;
    case 'idea_only':
      score -= 10;
      flags.push('Hồ sơ mới ở mức ý tưởng — cần soạn mô tả chi tiết và bản vẽ.');
      break;
  }

  if ((a.invention_summary?.length ?? 0) < 80) {
    score -= 5;
    flags.push('Mô tả sáng chế còn ngắn — nên bổ sung chi tiết kỹ thuật.');
  }

  if ((a.differentiators?.length ?? 0) >= 100) {
    score += 5;
  }

  const overallScore = Math.max(0, Math.min(100, Math.round(score)));

  return {
    overallScore,
    eligibilityLevel: scoreToLevel(overallScore),
    flags,
  };
}

export function getAnswerLabelsForPrompt(
  answers: Record<string, string>
): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const [id, value] of Object.entries(answers)) {
    if (value) labels[id] = getAnswerLabel(id, value);
  }
  return labels;
}
