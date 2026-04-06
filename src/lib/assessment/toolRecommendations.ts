import type { AssessmentCategory, ToolRecommendation } from './types';

const CATEGORY_TOOLS: Record<AssessmentCategory, ToolRecommendation[]> = {
  infrastructure: [
    {
      name: 'AWS / Google Cloud',
      category: 'Cloud Infrastructure',
      reason: 'Hạ tầng cloud linh hoạt, backup tự động',
      priority: 'high',
    },
    {
      name: 'Cloudflare',
      category: 'Security & CDN',
      reason: 'Bảo mật và tăng tốc website',
      priority: 'medium',
    },
  ],
  data: [
    {
      name: 'Power BI / Google Looker Studio',
      category: 'Business Intelligence',
      reason: 'Dashboard và phân tích dữ liệu trực quan',
      priority: 'high',
    },
    {
      name: 'HubSpot CRM',
      category: 'CRM',
      reason: 'Quản lý khách hàng và dữ liệu bán hàng tập trung',
      priority: 'high',
    },
  ],
  process: [
    {
      name: 'Zapier / n8n',
      category: 'Automation',
      reason: 'Tự động hóa workflow giữa các ứng dụng',
      priority: 'high',
    },
    {
      name: 'Monday.com / Asana',
      category: 'Project Management',
      reason: 'Quản lý quy trình và công việc',
      priority: 'medium',
    },
  ],
  people: [
    {
      name: 'LinkedIn Learning / Coursera Business',
      category: 'Training',
      reason: 'Đào tạo năng lực số cho nhân viên',
      priority: 'medium',
    },
    {
      name: 'Microsoft 365 / Google Workspace',
      category: 'Collaboration',
      reason: 'Nền tảng cộng tác và năng suất',
      priority: 'high',
    },
  ],
  aiReadiness: [
    {
      name: 'ChatGPT Team / Copilot',
      category: 'AI Productivity',
      reason: 'Tăng năng suất với AI generative',
      priority: 'high',
    },
    {
      name: 'QTS AI Agent',
      category: 'AI Platform',
      reason: 'Trợ lý AI tùy chỉnh cho doanh nghiệp',
      priority: 'high',
    },
  ],
};

export function getRuleBasedRecommendations(
  weakCategories: AssessmentCategory[]
): ToolRecommendation[] {
  const seen = new Set<string>();
  const recommendations: ToolRecommendation[] = [];

  for (const category of weakCategories) {
    for (const tool of CATEGORY_TOOLS[category]) {
      if (!seen.has(tool.name)) {
        seen.add(tool.name);
        recommendations.push(tool);
      }
    }
  }

  return recommendations.slice(0, 6);
}

export function getFallbackRoadmap(weakCategories: AssessmentCategory[]) {
  const phases = [
    { month: 'Tháng 1–2', phase: 'Đánh giá & Lập kế hoạch', focus: weakCategories[0] },
    { month: 'Tháng 3–4', phase: 'Triển khai nền tảng', focus: weakCategories[1] ?? weakCategories[0] },
    { month: 'Tháng 5–6', phase: 'Tối ưu & Mở rộng', focus: weakCategories[2] ?? weakCategories[0] },
  ];

  return phases.map(({ month, phase, focus }) => ({
    month,
    phase,
    actions: [
      `Khảo sát hiện trạng nhóm ${focus}`,
      'Xác định KPI và quick wins',
      'Triển khai pilot với 1 phòng ban',
    ],
    expectedOutcome: `Cải thiện điểm số nhóm yếu nhất lên 15–20 điểm`,
  }));
}
