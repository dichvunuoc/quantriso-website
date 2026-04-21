export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface OnboardingSession {
  id: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeTopic {
  id: string;
  title: string;
  category: 'hr' | 'culture' | 'it' | 'benefits' | 'general';
  content: string;
  keywords: string[];
}

export interface SuggestedQuestion {
  label: string;
  prompt: string;
}

export const HR_CONTACT = {
  email: 'hr@demo.qts.vn',
  hotline: '1900 1234 (ext. 101)',
  hours: 'Thứ 2 – Thứ 6, 8:30 – 17:30',
};
