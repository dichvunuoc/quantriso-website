import { cn } from '@/lib/utils';
import { getAccentClasses, type AccentKey } from '@/lib/design-tokens';

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: React.ReactNode;
  accentKey: AccentKey;
  className?: string;
}

export default function ChatBubble({
  role,
  content,
  accentKey,
  className,
}: ChatBubbleProps) {
  const accent = getAccentClasses(accentKey);
  const isUser = role === 'user';

  return (
    <div
      className={cn(
        'flex',
        isUser ? 'justify-end' : 'justify-start',
        className
      )}
    >
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
          isUser ? accent.bubbleUser : accent.bubbleAssistant,
          isUser ? 'rounded-br-md' : 'rounded-bl-md'
        )}
      >
        {content}
      </div>
    </div>
  );
}
