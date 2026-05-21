import type { MaturityLevel } from './types';

const MATURITY_LEVELS: MaturityLevel[] = [
  {
    level: 1,
    label: 'Manual',
    description: 'Quy trình chủ yếu thủ công, chưa số hóa cơ bản',
  },
  {
    level: 2,
    label: 'Digitized',
    description: 'Đã số hóa một phần, sử dụng công cụ cơ bản',
  },
  {
    level: 3,
    label: 'Automated',
    description: 'Tự động hóa quy trình chính, tích hợp hệ thống',
  },
  {
    level: 4,
    label: 'Data-driven',
    description: 'Ra quyết định dựa trên dữ liệu và phân tích',
  },
  {
    level: 5,
    label: 'AI-native',
    description: 'AI tích hợp sâu vào vận hành và chiến lược',
  },
];

export function getMaturityLevel(overallScore: number): MaturityLevel {
  if (overallScore <= 20) return MATURITY_LEVELS[0];
  if (overallScore <= 40) return MATURITY_LEVELS[1];
  if (overallScore <= 60) return MATURITY_LEVELS[2];
  if (overallScore <= 80) return MATURITY_LEVELS[3];
  return MATURITY_LEVELS[4];
}

export function getMaturityLabel(level: number): string {
  return MATURITY_LEVELS.find((m) => m.level === level)?.label ?? 'Unknown';
}
