import {
  COMPANY_NAME,
  ONBOARDING_KNOWLEDGE,
} from '@/data/onboardingKnowledge';
import { HR_CONTACT } from './types';

export function buildKnowledgeContext(): string {
  const sections = ONBOARDING_KNOWLEDGE.map(
    (topic) => `### ${topic.title}\n${topic.content}`
  );
  return sections.join('\n\n---\n\n');
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function findFallbackAnswer(query: string): string {
  const normalized = normalizeText(query);

  let bestMatch: { topic: (typeof ONBOARDING_KNOWLEDGE)[0]; score: number } | null =
    null;

  for (const topic of ONBOARDING_KNOWLEDGE) {
    let score = 0;
    for (const keyword of topic.keywords) {
      if (normalized.includes(normalizeText(keyword))) {
        score += keyword.split(' ').length;
      }
    }
    if (normalized.includes(normalizeText(topic.title))) {
      score += 3;
    }
    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { topic, score };
    }
  }

  if (bestMatch) {
    return `**${bestMatch.topic.title}**\n\n${bestMatch.topic.content}\n\n---\n*Nếu cần hỗ trợ thêm, vui lòng liên hệ HR: ${HR_CONTACT.email} hoặc ${HR_CONTACT.hotline}.*`;
  }

  return `Xin lỗi, tôi chưa tìm thấy thông tin phù hợp trong cơ sở dữ liệu nội bộ của **${COMPANY_NAME}**.

Vui lòng liên hệ phòng Nhân sự để được hỗ trợ trực tiếp:
- **Email:** ${HR_CONTACT.email}
- **Hotline:** ${HR_CONTACT.hotline}
- **Giờ làm việc:** ${HR_CONTACT.hours}`;
}
