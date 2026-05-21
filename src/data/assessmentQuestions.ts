import type { AssessmentCategory, AssessmentQuestion } from '@/lib/assessment/types';

export const ASSESSMENT_CATEGORIES: Array<{
  id: AssessmentCategory;
  label: string;
  description: string;
}> = [
  {
    id: 'infrastructure',
    label: 'Hạ tầng công nghệ',
    description: 'Cloud, SaaS, backup và bảo mật hệ thống',
  },
  {
    id: 'data',
    label: 'Dữ liệu',
    description: 'Tập trung dữ liệu, dashboard, BI và chất lượng dữ liệu',
  },
  {
    id: 'process',
    label: 'Quy trình',
    description: 'Tự động hóa, workflow và mức độ số hóa quy trình',
  },
  {
    id: 'people',
    label: 'Nhân sự',
    description: 'Đội ngũ IT, lãnh đạo công nghệ và năng lực số',
  },
  {
    id: 'aiReadiness',
    label: 'AI Readiness',
    description: 'Sẵn sàng ứng dụng AI và trí tuệ nhân tạo',
  },
];

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // A. Hạ tầng công nghệ (5)
  {
    id: 'infra_cloud',
    category: 'infrastructure',
    text: 'Doanh nghiệp có sử dụng cloud không?',
    type: 'single',
    options: [
      { value: 'full_cloud', label: '100% cloud (AWS/GCP/Azure)', score: 15 },
      { value: 'hybrid', label: 'Hybrid (cloud + on-prem)', score: 10 },
      { value: 'on_prem', label: 'Chủ yếu server nội bộ', score: 5 },
      { value: 'none', label: 'Chưa có hạ tầng số', score: 0 },
    ],
  },
  {
    id: 'infra_saas',
    category: 'infrastructure',
    text: 'Mô hình triển khai phần mềm chính?',
    type: 'single',
    options: [
      { value: 'saas', label: 'Chủ yếu SaaS (Google Workspace, M365...)', score: 12 },
      { value: 'mixed', label: 'Kết hợp SaaS và phần mềm cài đặt', score: 8 },
      { value: 'on_prem_soft', label: 'Chủ yếu phần mềm cài đặt nội bộ', score: 4 },
      { value: 'manual', label: 'Chủ yếu Excel/giấy tờ', score: 0 },
    ],
  },
  {
    id: 'infra_backup',
    category: 'infrastructure',
    text: 'Có hệ thống backup và disaster recovery không?',
    type: 'single',
    options: [
      { value: 'auto_daily', label: 'Backup tự động hàng ngày + DR plan', score: 15 },
      { value: 'manual_backup', label: 'Backup thủ công định kỳ', score: 8 },
      { value: 'partial', label: 'Chỉ backup một phần dữ liệu', score: 4 },
      { value: 'no_backup', label: 'Không có backup', score: -5 },
    ],
  },
  {
    id: 'infra_security',
    category: 'infrastructure',
    text: 'Mức độ bảo mật hệ thống?',
    type: 'single',
    options: [
      { value: 'enterprise', label: 'Firewall, MFA, audit log đầy đủ', score: 12 },
      { value: 'basic', label: 'Antivirus + password policy cơ bản', score: 7 },
      { value: 'minimal', label: 'Chỉ mật khẩu đơn giản', score: 3 },
      { value: 'none', label: 'Chưa quan tâm bảo mật', score: -5 },
    ],
  },
  {
    id: 'infra_network',
    category: 'infrastructure',
    text: 'Hạ tầng mạng và kết nối?',
    type: 'single',
    options: [
      { value: 'enterprise_net', label: 'Mạng doanh nghiệp, VPN, SD-WAN', score: 10 },
      { value: 'standard', label: 'WiFi văn phòng + internet cơ bản', score: 6 },
      { value: 'basic', label: 'Internet gia đình/cơ bản', score: 2 },
      { value: 'unstable', label: 'Kết nối không ổn định', score: 0 },
    ],
  },
  // B. Dữ liệu (5)
  {
    id: 'data_centralization',
    category: 'data',
    text: 'Dữ liệu doanh nghiệp được quản lý như thế nào?',
    type: 'single',
    options: [
      { value: 'centralized', label: 'Tập trung trên hệ thống/DB thống nhất', score: 15 },
      { value: 'partial', label: 'Một phần tập trung, một phần rời rạc', score: 8 },
      { value: 'scattered', label: 'Rời rạc trên nhiều file Excel/email', score: 3 },
      { value: 'paper', label: 'Chủ yếu giấy tờ', score: 0 },
    ],
  },
  {
    id: 'data_dashboard',
    category: 'data',
    text: 'Có dashboard báo cáo realtime không?',
    type: 'single',
    options: [
      { value: 'realtime', label: 'Dashboard realtime tự động cập nhật', score: 15 },
      { value: 'daily', label: 'Báo cáo cập nhật hàng ngày/tuần', score: 10 },
      { value: 'manual_report', label: 'Báo cáo thủ công định kỳ', score: 5 },
      { value: 'no_dashboard', label: 'Không có dashboard', score: 0 },
    ],
  },
  {
    id: 'data_bi',
    category: 'data',
    text: 'Có sử dụng công cụ BI/Analytics không?',
    type: 'single',
    options: [
      { value: 'advanced_bi', label: 'Power BI/Tableau/Looker đầy đủ', score: 15 },
      { value: 'basic_bi', label: 'Google Analytics/Excel pivot cơ bản', score: 8 },
      { value: 'planned', label: 'Đang lên kế hoạch triển khai', score: 4 },
      { value: 'no_bi', label: 'Chưa sử dụng BI', score: 0 },
    ],
  },
  {
    id: 'data_quality',
    category: 'data',
    text: 'Chất lượng và tính nhất quán của dữ liệu?',
    type: 'single',
    options: [
      { value: 'high', label: 'Dữ liệu sạch, chuẩn hóa, có governance', score: 12 },
      { value: 'moderate', label: 'Khá ổn nhưng còn trùng lặp/sai sót', score: 7 },
      { value: 'low', label: 'Nhiều lỗi, thiếu nhất quán', score: 3 },
      { value: 'unknown', label: 'Không biết/chưa đánh giá', score: 0 },
    ],
  },
  {
    id: 'data_crm_erp',
    category: 'data',
    text: 'Hệ thống quản lý dữ liệu kinh doanh?',
    type: 'single',
    options: [
      { value: 'crm_erp', label: 'Có cả CRM và ERP', score: 15 },
      { value: 'crm_only', label: 'Có CRM hoặc ERP', score: 10 },
      { value: 'basic_tools', label: 'Chỉ dùng Excel/Google Sheets', score: 4 },
      { value: 'none', label: 'Chưa có hệ thống', score: 0 },
    ],
  },
  // C. Quy trình (4)
  {
    id: 'process_manual_pct',
    category: 'process',
    text: 'Tỷ lệ quy trình còn thủ công?',
    type: 'single',
    options: [
      { value: 'under_20', label: 'Dưới 20% (phần lớn đã số hóa)', score: 15 },
      { value: '20_50', label: '20–50%', score: 10 },
      { value: '50_80', label: '50–80%', score: 5 },
      { value: 'over_80', label: 'Trên 80% (hầu hết thủ công)', score: 0 },
    ],
  },
  {
    id: 'process_automation',
    category: 'process',
    text: 'Mức độ tự động hóa quy trình?',
    type: 'single',
    options: [
      { value: 'full_auto', label: 'Workflow automation đa phòng ban', score: 15 },
      { value: 'partial_auto', label: 'Tự động hóa một số quy trình chính', score: 10 },
      { value: 'basic_auto', label: 'Email auto-reply, form cơ bản', score: 5 },
      { value: 'no_auto', label: 'Chưa có automation', score: 0 },
    ],
  },
  {
    id: 'process_tools',
    category: 'process',
    text: 'Công cụ quản lý quy trình?',
    type: 'single',
    options: [
      { value: 'bpm_erp', label: 'BPM/ERP workflow module', score: 12 },
      { value: 'project_tools', label: 'Trello/Asana/Monday', score: 8 },
      { value: 'email_chat', label: 'Chủ yếu email/chat', score: 3 },
      { value: 'none', label: 'Không có công cụ', score: 0 },
    ],
  },
  {
    id: 'process_integration',
    category: 'process',
    text: 'Tích hợp liên thông giữa các hệ thống?',
    type: 'single',
    options: [
      { value: 'api_full', label: 'API/integration đầy đủ giữa hệ thống', score: 12 },
      { value: 'partial_int', label: 'Tích hợp một phần', score: 7 },
      { value: 'manual_sync', label: 'Đồng bộ thủ công giữa hệ thống', score: 3 },
      { value: 'silos', label: 'Các hệ thống hoạt động độc lập', score: 0 },
    ],
  },
  // D. Nhân sự (4)
  {
    id: 'people_it_team',
    category: 'people',
    text: 'Có đội ngũ IT/CNTT không?',
    type: 'single',
    options: [
      { value: 'dedicated', label: 'Team IT chuyên trách (3+ người)', score: 15 },
      { value: 'small_team', label: '1–2 người IT part-time', score: 8 },
      { value: 'outsourced', label: 'Thuê ngoài khi cần', score: 5 },
      { value: 'no_it', label: 'Không có IT', score: 0 },
    ],
  },
  {
    id: 'people_cto',
    category: 'people',
    text: 'Có vai trò lãnh đạo công nghệ (CTO/CIO/CDO)?',
    type: 'single',
    options: [
      { value: 'yes_dedicated', label: 'Có CTO/CIO chuyên trách', score: 15 },
      { value: 'yes_parttime', label: 'Giám đốc kiêm nhiệm', score: 8 },
      { value: 'planned', label: 'Đang tuyển/lên kế hoạch', score: 4 },
      { value: 'no', label: 'Chưa có', score: 0 },
    ],
  },
  {
    id: 'people_digital_literacy',
    category: 'people',
    text: 'Năng lực số của nhân viên?',
    type: 'single',
    options: [
      { value: 'high', label: 'Đa số thành thạo công cụ số', score: 12 },
      { value: 'moderate', label: 'Một phần thành thạo', score: 7 },
      { value: 'low', label: 'Còn nhiều người gặp khó khăn', score: 3 },
      { value: 'very_low', label: 'Hầu hết chưa quen công nghệ', score: 0 },
    ],
  },
  {
    id: 'people_training',
    category: 'people',
    text: 'Chương trình đào tạo chuyển đổi số?',
    type: 'single',
    options: [
      { value: 'regular', label: 'Đào tạo định kỳ, có lộ trình', score: 12 },
      { value: 'occasional', label: 'Đào tạo không thường xuyên', score: 6 },
      { value: 'onboarding_only', label: 'Chỉ đào tạo khi onboarding', score: 3 },
      { value: 'none', label: 'Chưa có đào tạo', score: 0 },
    ],
  },
  // E. AI Readiness (4)
  {
    id: 'ai_usage',
    category: 'aiReadiness',
    text: 'Doanh nghiệp có đang sử dụng AI không?',
    type: 'single',
    options: [
      { value: 'production', label: 'AI trong production (chatbot, analytics...)', score: 15 },
      { value: 'pilot', label: 'Đang pilot/thử nghiệm', score: 10 },
      { value: 'exploring', label: 'Đang tìm hiểu', score: 5 },
      { value: 'none', label: 'Chưa sử dụng AI', score: 0 },
    ],
  },
  {
    id: 'ai_chatgpt',
    category: 'aiReadiness',
    text: 'Nhân viên có sử dụng ChatGPT/công cụ AI generative?',
    type: 'single',
    options: [
      { value: 'widespread', label: 'Phổ biến, có policy sử dụng', score: 12 },
      { value: 'some', label: 'Một số phòng ban sử dụng', score: 7 },
      { value: 'few', label: 'Vài cá nhân tự dùng', score: 3 },
      { value: 'none', label: 'Chưa ai sử dụng', score: 0 },
    ],
  },
  {
    id: 'ai_data_ready',
    category: 'aiReadiness',
    text: 'Dữ liệu có đủ sạch để train/feed AI không?',
    type: 'single',
    options: [
      { value: 'ready', label: 'Dữ liệu structured, sẵn sàng cho AI', score: 15 },
      { value: 'partial_ready', label: 'Một phần dữ liệu sẵn sàng', score: 8 },
      { value: 'needs_work', label: 'Cần làm sạch/chuẩn hóa nhiều', score: 4 },
      { value: 'not_ready', label: 'Chưa sẵn sàng', score: 0 },
    ],
  },
  {
    id: 'ai_strategy',
    category: 'aiReadiness',
    text: 'Có chiến lược/chính sách AI rõ ràng không?',
    type: 'single',
    options: [
      { value: 'formal', label: 'Có chiến lược AI chính thức', score: 12 },
      { value: 'informal', label: 'Có định hướng nhưng chưa formal', score: 7 },
      { value: 'considering', label: 'Đang cân nhắc', score: 3 },
      { value: 'none', label: 'Chưa có', score: 0 },
    ],
  },
];

export const INDUSTRIES = [
  'Sản xuất',
  'Bán lẻ & E-commerce',
  'Dịch vụ tài chính',
  'Y tế & Dược phẩm',
  'Giáo dục & Đào tạo',
  'Logistics & Vận tải',
  'Bất động sản',
  'F&B & Nhà hàng',
  'Công nghệ & IT',
  'Tư vấn & Dịch vụ chuyên nghiệp',
  'Khác',
];

export const EMPLOYEE_RANGES = [
  'Dưới 10',
  '10–50',
  '51–200',
  '201–500',
  'Trên 500',
];

export const REVENUE_RANGES = [
  'Dưới 1 tỷ VNĐ/năm',
  '1–5 tỷ VNĐ/năm',
  '5–20 tỷ VNĐ/năm',
  '20–100 tỷ VNĐ/năm',
  'Trên 100 tỷ VNĐ/năm',
];

export function getQuestionsByCategory(category: AssessmentCategory): AssessmentQuestion[] {
  return ASSESSMENT_QUESTIONS.filter((q) => q.category === category);
}
