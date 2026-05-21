import { z } from 'zod';
import type { AIAnalysis, CompanyInfo, ScoringResult } from './types';
import { getAnswerLabels } from './scoring';
import {
  getFallbackRoadmap,
  getRuleBasedRecommendations,
} from './toolRecommendations';

const AIAnalysisSchema = z.object({
  executiveSummary: z.string(),
  topWeaknesses: z.array(
    z.object({
      area: z.string(),
      description: z.string(),
      impact: z.string(),
    })
  ),
  roadmap6Months: z.array(
    z.object({
      month: z.string(),
      phase: z.string(),
      actions: z.array(z.string()),
      expectedOutcome: z.string(),
    })
  ),
  toolRecommendations: z.array(
    z.object({
      name: z.string(),
      category: z.string(),
      reason: z.string(),
      priority: z.enum(['high', 'medium', 'low']),
    })
  ),
  qtsServiceSuggestions: z.array(
    z.object({
      service: z.string(),
      reason: z.string(),
    })
  ),
});

function buildFallbackAnalysis(
  scoring: ScoringResult,
  companyInfo: CompanyInfo
): AIAnalysis {
  const weakCategories = scoring.weaknesses.map((w) => w.category);

  return {
    executiveSummary: `${companyInfo.companyName} đạt ${scoring.overallScore}/100 điểm năng lực công nghệ, ở mức Level ${scoring.maturity.level} — ${scoring.maturity.label}. So với trung bình ngành ${companyInfo.industry} (${scoring.benchmark.industryAverage} điểm), doanh nghiệp ${scoring.benchmark.delta >= 0 ? 'đang dẫn trước' : 'còn khoảng cách'} ${Math.abs(scoring.benchmark.delta)} điểm. Cần ưu tiên cải thiện: ${scoring.weaknesses.map((w) => w.area).join(', ')}.`,
    topWeaknesses: scoring.weaknesses.map((w) => ({
      area: w.area,
      description: w.description,
      impact: `Ảnh hưởng trực tiếp đến hiệu suất vận hành và khả năng cạnh tranh trong nhóm ${w.area}.`,
    })),
    roadmap6Months: getFallbackRoadmap(weakCategories),
    toolRecommendations: getRuleBasedRecommendations(weakCategories),
    qtsServiceSuggestions: [
      {
        service: 'Tư vấn số hóa quản trị',
        reason: 'Xây dựng lộ trình chuyển đổi số phù hợp quy mô và ngành',
      },
      {
        service: 'Triển khai AI Agent doanh nghiệp',
        reason: 'Tự động hóa tư vấn, CSKH và quy trình nội bộ',
      },
    ],
  };
}

export async function analyzeAssessment(
  companyInfo: CompanyInfo,
  answers: Record<string, string>,
  scoring: ScoringResult
): Promise<AIAnalysis> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    return buildFallbackAnalysis(scoring, companyInfo);
  }

  const answerLabels = getAnswerLabels(answers);
  const categorySummary = scoring.categoryScores
    .map((cs) => `- ${cs.label}: ${cs.score}/100`)
    .join('\n');

  const systemPrompt = `Bạn là consultant chuyển đổi số cấp McKinsey/Deloitte, viết báo cáo executive summary bằng tiếng Việt.
QUAN TRỌNG: KHÔNG thay đổi điểm số đã được cung cấp. Chỉ phân tích và đề xuất.
Trả về JSON hợp lệ với cấu trúc:
{
  "executiveSummary": "2-3 đoạn tóm tắt cho lãnh đạo",
  "topWeaknesses": [{"area": "...", "description": "...", "impact": "..."}],
  "roadmap6Months": [{"month": "Tháng 1-2", "phase": "...", "actions": ["..."], "expectedOutcome": "..."}],
  "toolRecommendations": [{"name": "...", "category": "...", "reason": "...", "priority": "high|medium|low"}],
  "qtsServiceSuggestions": [{"service": "...", "reason": "..."}]
}
Đề xuất dịch vụ QTS: tư vấn số hóa, đào tạo AI, triển khai AI Agent, QTS AI Content Creator.`;

  const userPrompt = `Phân tích assessment cho:
Công ty: ${companyInfo.companyName}
Ngành: ${companyInfo.industry}
Quy mô: ${companyInfo.employeeCount} nhân viên
Doanh thu: ${companyInfo.revenue}
Pain points: ${companyInfo.painPoints || 'Không nêu'}

Điểm tổng: ${scoring.overallScore}/100
Mức trưởng thành: Level ${scoring.maturity.level} — ${scoring.maturity.label}
Benchmark ngành: ${scoring.benchmark.industryAverage} (chênh lệch: ${scoring.benchmark.delta >= 0 ? '+' : ''}${scoring.benchmark.delta})

Điểm theo nhóm:
${categorySummary}

3 điểm yếu (đã tính sẵn):
${scoring.weaknesses.map((w) => `- ${w.area}: ${w.score}/100 — ${w.description}`).join('\n')}

Câu trả lời chi tiết:
${Object.entries(answerLabels).map(([q, a]) => `- ${q}: ${a}`).join('\n')}`;

  try {
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.5,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      console.error('DeepSeek analysis error:', await response.text());
      return buildFallbackAnalysis(scoring, companyInfo);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return buildFallbackAnalysis(scoring, companyInfo);

    const parsed = AIAnalysisSchema.safeParse(JSON.parse(content));
    if (!parsed.success) {
      console.error('AI analysis parse error:', parsed.error);
      return buildFallbackAnalysis(scoring, companyInfo);
    }

    return parsed.data;
  } catch (error) {
    console.error('AI analysis failed:', error);
    return buildFallbackAnalysis(scoring, companyInfo);
  }
}
