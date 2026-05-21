export type AssessmentCategory =
  | 'infrastructure'
  | 'data'
  | 'process'
  | 'people'
  | 'aiReadiness';

export interface QuestionOption {
  value: string;
  label: string;
  score: number;
}

export interface AssessmentQuestion {
  id: string;
  category: AssessmentCategory;
  text: string;
  type: 'single' | 'scale';
  options: QuestionOption[];
  weight?: number;
}

export interface CompanyInfo {
  companyName: string;
  industry: string;
  employeeCount: string;
  revenue: string;
  painPoints: string;
}

export interface CategoryScore {
  category: AssessmentCategory;
  label: string;
  score: number;
  maxScore: number;
}

export interface Weakness {
  area: string;
  category: AssessmentCategory;
  score: number;
  description: string;
}

export interface MaturityLevel {
  level: number;
  label: string;
  description: string;
}

export interface RoadmapItem {
  month: string;
  phase: string;
  actions: string[];
  expectedOutcome: string;
}

export interface ToolRecommendation {
  name: string;
  category: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
}

export interface QtsServiceSuggestion {
  service: string;
  reason: string;
}

export interface AIAnalysis {
  executiveSummary: string;
  topWeaknesses: Array<{ area: string; description: string; impact: string }>;
  roadmap6Months: RoadmapItem[];
  toolRecommendations: ToolRecommendation[];
  qtsServiceSuggestions: QtsServiceSuggestion[];
}

export interface ScoringResult {
  overallScore: number;
  categoryScores: CategoryScore[];
  maturity: MaturityLevel;
  weaknesses: Weakness[];
  benchmark: {
    industryAverage: number;
    delta: number;
  };
}

export interface AssessmentRecord {
  id: string;
  createdAt: string;
  companyInfo: CompanyInfo;
  answers: Record<string, string>;
  scoring: ScoringResult;
  analysis: AIAnalysis;
  email?: string;
  contactName?: string;
  emailSentAt?: string;
}

export interface SubmitAssessmentResponse {
  assessmentId: string;
  scoring: ScoringResult;
  analysis: AIAnalysis;
}

export const CATEGORY_LABELS: Record<AssessmentCategory, string> = {
  infrastructure: 'Hạ tầng công nghệ',
  data: 'Dữ liệu',
  process: 'Quy trình',
  people: 'Nhân sự',
  aiReadiness: 'AI Readiness',
};

export const CATEGORY_ORDER: AssessmentCategory[] = [
  'infrastructure',
  'data',
  'process',
  'people',
  'aiReadiness',
];
