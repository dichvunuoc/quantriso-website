'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { getAccentClasses } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';
import type { PatentQuestion } from '@/lib/patent/types';
import { Send } from 'lucide-react';
import { useState } from 'react';

const accent = getAccentClasses('patent');

interface ChatInputProps {
  question: PatentQuestion;
  onSubmit: (value: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  question,
  onSubmit,
  disabled = false,
}: ChatInputProps) {
  const [textValue, setTextValue] = useState('');

  if (question.type === 'single' && question.options) {
    return (
      <div className="space-y-2">
        {question.options.map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            onClick={() => onSubmit(option.value)}
            className={cn(
              'w-full text-left px-4 py-3 rounded-xl border text-sm transition-all',
              'border-gray-200 bg-white hover:bg-violet-50',
              accent.optionHover,
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    );
  }

  const isTextarea = question.type === 'textarea';

  return (
    <div className="space-y-3">
      {isTextarea ? (
        <Textarea
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          disabled={disabled}
          rows={4}
          placeholder="Nhập câu trả lời của bạn..."
          className={`rounded-xl resize-none ${accent.inputFocus}`}
        />
      ) : (
        <Input
          type="text"
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          disabled={disabled}
          placeholder="Nhập câu trả lời..."
          className={`h-12 rounded-xl ${accent.inputFocus}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && textValue.trim()) {
              onSubmit(textValue.trim());
              setTextValue('');
            }
          }}
        />
      )}
      <Button
        type="button"
        disabled={disabled || !textValue.trim()}
        onClick={() => {
          if (textValue.trim()) {
            onSubmit(textValue.trim());
            setTextValue('');
          }
        }}
        className={accent.buttonPrimary}
      >
        <Send className="w-4 h-4 mr-2" />
        Gửi
      </Button>
    </div>
  );
}
