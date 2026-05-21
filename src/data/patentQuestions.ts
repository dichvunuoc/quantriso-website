import type { PatentQuestion } from '@/lib/patent/types';

export const PATENT_QUESTIONS: PatentQuestion[] = [
  {
    id: 'applicant_name',
    text: 'Tên tổ chức hoặc cá nhân dự kiến nộp đơn sáng chế là gì?',
    type: 'text',
  },
  {
    id: 'applicant_type',
    text: 'Loại hình người nộp đơn?',
    type: 'single',
    options: [
      { value: 'enterprise', label: 'Doanh nghiệp' },
      { value: 'individual', label: 'Cá nhân' },
      { value: 'research', label: 'Viện / trường nghiên cứu' },
      { value: 'startup', label: 'Startup / nhóm sáng lập' },
    ],
  },
  {
    id: 'technical_field',
    text: 'Sáng chế thuộc lĩnh vực kỹ thuật nào? (VD: cơ khí, phần mềm, hóa học, điện tử…)',
    type: 'text',
  },
  {
    id: 'invention_summary',
    text: 'Mô tả ngắn gọn giải pháp / sáng chế của bạn (ý tưởng cốt lõi).',
    type: 'textarea',
  },
  {
    id: 'problem_solved',
    text: 'Vấn đề kỹ thuật nào mà giải pháp này giải quyết?',
    type: 'textarea',
  },
  {
    id: 'differentiators',
    text: 'Điểm khác biệt chính so với giải pháp / sản phẩm hiện có trên thị trường?',
    type: 'textarea',
  },
  {
    id: 'prior_art_known',
    text: 'Bạn đã biết sáng chế, bài báo hoặc sản phẩm tương tự nào chưa?',
    type: 'single',
    options: [
      { value: 'none', label: 'Chưa tìm thấy tương tự rõ ràng' },
      { value: 'some', label: 'Có một vài tài liệu / sản phẩm liên quan' },
      { value: 'many', label: 'Có nhiều giải pháp tương tự đã biết' },
    ],
  },
  {
    id: 'prior_art_sources',
    text: 'Nếu có, mô tả sơ bộ các nguồn prior art (tên, link, sản phẩm…).',
    type: 'textarea',
    showWhen: {
      questionId: 'prior_art_known',
      values: ['some', 'many'],
    },
  },
  {
    id: 'public_disclosure',
    text: 'Giải pháp đã được công bố công khai chưa? (hội chợ, báo chí, website, thuyết trình…)',
    type: 'single',
    options: [
      { value: 'no', label: 'Chưa công bố' },
      { value: 'yes_recent', label: 'Đã công bố trong vòng 12 tháng' },
      { value: 'yes_old', label: 'Đã công bố hơn 12 tháng' },
    ],
  },
  {
    id: 'disclosure_date',
    text: 'Thời điểm / hình thức công bố (nếu đã công bố).',
    type: 'text',
    showWhen: {
      questionId: 'public_disclosure',
      values: ['yes_recent', 'yes_old'],
    },
  },
  {
    id: 'industrial_applicability',
    text: 'Giải pháp có thể được sản xuất hoặc sử dụng trong công nghiệp không?',
    type: 'single',
    options: [
      { value: 'yes_clear', label: 'Có — rõ ràng và khả thi' },
      { value: 'yes_theoretical', label: 'Có — nhưng cần thử nghiệm thêm' },
      { value: 'uncertain', label: 'Chưa chắc chắn' },
    ],
  },
  {
    id: 'documents_ready',
    text: 'Bạn đã có những tài liệu nào?',
    type: 'single',
    options: [
      { value: 'full', label: 'Bản vẽ + mô tả chi tiết + claims nháp' },
      { value: 'partial', label: 'Mô tả / bản vẽ một phần' },
      { value: 'idea_only', label: 'Mới ở mức ý tưởng / tóm tắt' },
    ],
  },
  {
    id: 'filing_scope',
    text: 'Phạm vi bảo hộ dự kiến?',
    type: 'single',
    options: [
      { value: 'vn_only', label: 'Chỉ Việt Nam' },
      { value: 'vn_then_pct', label: 'Việt Nam trước, sau đó PCT / quốc tế' },
      { value: 'international', label: 'Ưu tiên thị trường quốc tế ngay' },
    ],
  },
  {
    id: 'filing_urgency',
    text: 'Mức độ ưu tiên thời gian nộp đơn?',
    type: 'single',
    options: [
      { value: 'urgent', label: 'Gấp — trong 1–3 tháng' },
      { value: 'normal', label: 'Bình thường — 3–6 tháng' },
      { value: 'exploring', label: 'Đang khảo sát / chưa xác định' },
    ],
  },
];

export function getVisibleQuestions(
  answers: Record<string, string>
): PatentQuestion[] {
  return PATENT_QUESTIONS.filter((q) => {
    if (!q.showWhen) return true;
    const depAnswer = answers[q.showWhen.questionId];
    return q.showWhen.values.includes(depAnswer);
  });
}

export function getAnswerLabel(
  questionId: string,
  value: string
): string {
  const question = PATENT_QUESTIONS.find((q) => q.id === questionId);
  if (!question) return value;
  if (question.type === 'single' && question.options) {
    return question.options.find((o) => o.value === value)?.label ?? value;
  }
  return value;
}
