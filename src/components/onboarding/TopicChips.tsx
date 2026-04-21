'use client';

import { getAccentClasses } from '@/lib/design-tokens';

const accent = getAccentClasses('onboarding');

interface TopicChipsProps {
  topics: { label: string; prompt: string }[];
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

export default function TopicChips({
  topics,
  onSelect,
  disabled = false,
}: TopicChipsProps) {
  return (
    <div className="flex flex-wrap gap-2 px-4 pb-3 shrink-0">
      {topics.map((topic) => (
        <button
          key={topic.label}
          type="button"
          onClick={() => onSelect(topic.prompt)}
          disabled={disabled}
          className={`text-xs font-medium px-3 py-1.5 rounded-full border ${accent.border} ${accent.bgLight} ${accent.text} hover:opacity-80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {topic.label}
        </button>
      ))}
    </div>
  );
}
