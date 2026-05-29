'use client';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getAccentClasses } from '@/lib/design-tokens';
import { Send } from 'lucide-react';

const accent = getAccentClasses('onboarding');

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function ChatComposer({
  value,
  onChange,
  onSend,
  disabled = false,
  placeholder = 'Nhập câu hỏi của bạn...',
}: ChatComposerProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled) onSend();
    }
  };

  return (
    <div className="flex gap-3 items-end border-t border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 shrink-0 backdrop-blur-md">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={1}
        placeholder={placeholder}
        className={`flex-1 resize-none rounded-xl min-h-[44px] max-h-32 focus-visible:ring-teal-500 dark:focus-visible:ring-teal-400 ${accent.inputFocus}`}
      />
      <Button
        onClick={onSend}
        disabled={disabled || !value.trim()}
        className={`${accent.buttonPrimary} shrink-0 h-11 px-4 rounded-xl transition-all duration-200 cursor-pointer`}
        aria-label="Gửi tin nhắn"
      >
        <Send className="w-4 h-4" />
      </Button>
    </div>
  );
}
