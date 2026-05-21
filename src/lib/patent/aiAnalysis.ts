import { z } from 'zod';
import { getAnswerLabelsForPrompt } from './scoring';
import type {
  PatentAnalysis,
  PatentIntake,
  PatentScoringResult,
} from './types';

const CriterionSchema = z.object({
  score: z.string(),
  analysis: z.string(),
});

const PatentAnalysisSchema = z.object({
  executiveSummary: z.string(),
  patentability: z.object({
    tinh_moi: CriterionSchema,
    sang_kien: CriterionSchema,
    ap_dung_cong_nghiep: CriterionSchema,
  }),
  risks: z.array(z.string()),
  documentChecklist: z.array(
    z.object({
      item: z.string(),
      required: z.boolean(),
      note: z.string(),
    })
  ),
  draftReport: z.object({
    titleSuggestion: z.string(),
    abstractDraft: z.string(),
    claimsOutline: z.array(z.string()),
    descriptionOutline: z.array(z.string()),
    nextSteps: z.array(z.string()),
  }),
});

function buildFallbackAnalysis(
  intake: PatentIntake,
  scoring: PatentScoringResult
): PatentAnalysis {
  const levelLabel =
    scoring.eligibilityLevel === 'cao'
      ? 'cao'
      : scoring.eligibilityLevel === 'trung_binh'
        ? 'trung bình'
        : 'thấp';

  const summary = intake.invention.summary || 'Chưa mô tả đầy đủ';
  const applicant = intake.applicant.applicantName || 'Người nộp đơn';

  return {
    eligibilityScore: scoring.overallScore,
    eligibilityLevel: scoring.eligibilityLevel,
    executiveSummary: `${applicant} đạt ${scoring.overallScore}/100 điểm đánh giá sơ bộ khả năng đăng ký sáng chế (mức ${levelLabel}). Giải pháp thuộc lĩnh vực ${intake.invention.technicalField || 'chưa xác định'}. Tóm tắt: ${summary.slice(0, 300)}${summary.length > 300 ? '…' : ''}. Đây là đánh giá tham khảo, không thay tư vấn luật sư hoặc đại diện SHTT.`,
    patentability: {
      tinh_moi: {
        score: scoring.overallScore >= 60 ? 'Khả quan' : 'Cần xem xét',
        analysis: `Dựa trên mức độ khác biệt mô tả và prior art: ${intake.priorArt.knownSimilar === 'none' ? 'chưa ghi nhận tương tự rõ.' : 'cần tra cứu và đối chiếu chi tiết.'}`,
      },
      sang_kien: {
        score: scoring.overallScore >= 55 ? 'Khả quan' : 'Cần làm rõ',
        analysis: `Giải pháp ${intake.invention.differentiators ? 'có nêu điểm khác biệt.' : 'cần bổ sung so sánh với kỹ thuật hiện có.'}`,
      },
      ap_dung_cong_nghiep: {
        score:
          intake.patentability.industrialApplicability === 'yes_clear'
            ? 'Đạt'
            : 'Cần chứng minh thêm',
        analysis: `Khả năng áp dụng công nghiệp: ${intake.patentability.industrialApplicability || 'chưa đánh giá'}.`,
      },
    },
    risks: [
      ...scoring.flags,
      'Kết quả chỉ mang tính tham khảo theo thông tin người dùng cung cấp.',
      'Cần tra cứu CSDL patent và tư vấn đại diện SHTT trước khi nộp đơn chính thức.',
    ],
    documentChecklist: [
      {
        item: 'Đơn đề nghị cấp bằng sáng chế (Mẫu A)',
        required: true,
        note: 'Theo quy định Cục SHTT',
      },
      {
        item: 'Mô tả sáng chế (Description)',
        required: true,
        note: intake.documents.readiness === 'idea_only' ? 'Cần soạn từ đầu' : 'Hoàn thiện bản hiện có',
      },
      {
        item: 'Yêu cầu bảo hộ (Claims)',
        required: true,
        note: 'Khung claims phải do chuyên gia SHTT rà soát',
      },
      {
        item: 'Bản vẽ / sơ đồ (nếu có)',
        required: false,
        note: 'Bắt buộc khi sáng chế cần minh họa',
      },
      {
        item: 'Tóm tắt sáng chế (Abstract)',
        required: true,
        note: 'Tối đa theo quy định hiện hành',
      },
    ],
    draftReport: {
      titleSuggestion: intake.invention.summary
        ? intake.invention.summary.slice(0, 120)
        : 'Giải pháp kỹ thuật [cần đặt tên cụ thể]',
      abstractDraft: `Sáng chế liên quan đến ${intake.invention.technicalField || 'lĩnh vực kỹ thuật'}, giải quyết ${intake.invention.problemSolved || 'vấn đề kỹ thuật đã nêu'} bằng ${intake.invention.summary || 'giải pháp mô tả ở trên'}.`,
      claimsOutline: [
        'Claim 1 (độc lập): Giải pháp kỹ thuật bao gồm các đặc trưng cốt lõi…',
        'Claim 2–N (phụ thuộc): Các biến thể và chi tiết bổ sung…',
      ],
      descriptionOutline: [
        'Lĩnh vực kỹ thuật',
        'Bối cảnh kỹ thuật và vấn đề cần giải quyết',
        'Mô tả giải pháp / sáng chế',
        'Hiệu quả / ưu điểm',
        'Sơ đồ minh họa (nếu có)',
      ],
      nextSteps: [
        'Tra cứu prior art trên WIPO, Google Patents và CSDL Việt Nam',
        'Hoàn thiện mô tả chi tiết và bản vẽ kỹ thuật',
        'Liên hệ đại diện SHTT để rà soát claims và nộp đơn',
        scoring.eligibilityLevel === 'thap'
          ? 'Xem xét cải tiến giải pháp hoặc chuyển sang kiểu dáng công nghiệp / quyền tác giả nếu phù hợp'
          : 'Chuẩn bị hồ sơ nộp đơn theo lộ trình đã chọn',
      ],
    },
  };
}

export async function analyzePatent(
  intake: PatentIntake,
  scoring: PatentScoringResult
): Promise<PatentAnalysis> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const fallback = buildFallbackAnalysis(intake, scoring);

  if (!apiKey) {
    return fallback;
  }

  const labels = getAnswerLabelsForPrompt(intake.answers);

  const systemPrompt = `Bạn là chuyên gia sở hữu trí tuệ tại Việt Nam, hỗ trợ chuẩn bị hồ sơ sáng chế.
QUAN TRỌNG: Điểm eligibilityScore ${scoring.overallScore} và mức ${scoring.eligibilityLevel} đã được tính sẵn — KHÔNG thay đổi trong JSON trả về (client sẽ gán lại).
Trả về JSON hợp lệ (không bọc markdown) với cấu trúc:
{
  "executiveSummary": "2-3 đoạn tiếng Việt",
  "patentability": {
    "tinh_moi": { "score": "Khả quan|Cần xem xét|Thấp", "analysis": "..." },
    "sang_kien": { "score": "...", "analysis": "..." },
    "ap_dung_cong_nghiep": { "score": "...", "analysis": "..." }
  },
  "risks": ["..."],
  "documentChecklist": [{ "item": "...", "required": true, "note": "..." }],
  "draftReport": {
    "titleSuggestion": "...",
    "abstractDraft": "...",
    "claimsOutline": ["..."],
    "descriptionOutline": ["..."],
    "nextSteps": ["..."]
  }
}
Ghi chú: Đây là tư vấn sơ bộ, không thay luật sư. Tham chiếu Luật SHTT Việt Nam.`;

  const userPrompt = `Phân tích hồ sơ sáng chế:
Người nộp: ${intake.applicant.applicantName} (${intake.applicant.applicantType})
Email: ${intake.applicant.contactEmail || 'không có'}

Điểm đánh giá sơ bộ: ${scoring.overallScore}/100 (${scoring.eligibilityLevel})
Cờ rủi ro: ${scoring.flags.join('; ') || 'không có'}

Lĩnh vực: ${intake.invention.technicalField}
Tóm tắt: ${intake.invention.summary}
Vấn đề: ${intake.invention.problemSolved}
Khác biệt: ${intake.invention.differentiators}
Prior art: ${labels.prior_art_known ?? intake.priorArt.knownSimilar}
Nguồn prior art: ${intake.priorArt.sources || '—'}
Công bố: ${labels.public_disclosure ?? intake.disclosure.publiclyDisclosed}
Tài liệu: ${labels.documents_ready ?? intake.documents.readiness}
Phạm vi: ${labels.filing_scope ?? intake.filing.scope}
Ưu tiên: ${labels.filing_urgency ?? intake.filing.urgency}

Chi tiết câu trả lời:
${Object.entries(labels).map(([k, v]) => `- ${k}: ${v}`).join('\n')}`;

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
        temperature: 0.4,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      console.error('Patent DeepSeek error:', await response.text());
      return fallback;
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return fallback;

    const parsed = PatentAnalysisSchema.safeParse(JSON.parse(content));
    if (!parsed.success) {
      console.error('Patent AI parse error:', parsed.error);
      return fallback;
    }

    return {
      eligibilityScore: scoring.overallScore,
      eligibilityLevel: scoring.eligibilityLevel,
      ...parsed.data,
    };
  } catch (error) {
    console.error('Patent AI failed:', error);
    return fallback;
  }
}
