'use client';

import { Button } from '@/components/ui/button';
import AppToolShell from '@/components/shared/AppToolShell';
import {
  COMPANY_NAME,
  SUGGESTED_QUESTIONS,
  WELCOME_MESSAGE,
} from '@/data/onboardingKnowledge';
import type { ChatMessage } from '@/lib/onboarding/types';
import { GraduationCap, HeadphonesIcon } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ChatComposer from './ChatComposer';
import EscalateBanner from './EscalateBanner';
import MessageList from './MessageList';
import TopicChips from './TopicChips';

export default function OnboardingChat() {
  const sessionId = useMemo(() => uuidv4(), []);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [error, setError] = useState('');
  const [showEscalate, setShowEscalate] = useState(false);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      setError('');
      const userMessage: ChatMessage = { role: 'user', content: trimmed };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setInput('');
      setIsStreaming(true);
      setStreamingContent('');

      try {
        const res = await fetch('/api/onboarding/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: nextMessages,
            sessionId,
          }),
        });

        const contentType = res.headers.get('content-type') ?? '';

        if (contentType.includes('application/json')) {
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || 'Gửi tin nhắn thất bại');
          }
          const assistantMessage: ChatMessage = {
            role: 'assistant',
            content: data.content,
          };
          setMessages([...nextMessages, assistantMessage]);
          setIsStreaming(false);
          return;
        }

        if (!res.ok) {
          throw new Error('Gửi tin nhắn thất bại');
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error('Không thể đọc luồng phản hồi');

        const decoder = new TextDecoder('utf-8');
        let buffer = '';
        let fullContent = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          let newlineIndex;

          while ((newlineIndex = buffer.indexOf('\n')) >= 0) {
            const line = buffer.slice(0, newlineIndex).trim();
            buffer = buffer.slice(newlineIndex + 1);

            if (!line.startsWith('data: ')) continue;

            const dataStr = line.slice(6);
            if (dataStr === '[DONE]') continue;

            try {
              const data = JSON.parse(dataStr);
              const chunk = data.content ?? '';
              if (chunk) {
                fullContent += chunk;
                setStreamingContent(fullContent);
              }
            } catch {
              // skip malformed chunks
            }
          }
        }

        if (fullContent) {
          setMessages([
            ...nextMessages,
            { role: 'assistant', content: fullContent },
          ]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra');
      } finally {
        setIsStreaming(false);
        setStreamingContent('');
      }
    },
    [isStreaming, messages, sessionId]
  );

  const handleSend = () => sendMessage(input);
  const handleTopicSelect = (prompt: string) => sendMessage(prompt);

  return (
    <AppToolShell
      accentKey="onboarding"
      title="Trợ lý Onboarding"
      subtitle={COMPANY_NAME}
      maxWidth="3xl"
      fixedHeight
      contentClassName="p-0 flex flex-col overflow-hidden"
      headerExtra={
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowEscalate(true)}
          className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white shrink-0"
        >
          <HeadphonesIcon className="w-4 h-4 mr-1.5" />
          Liên hệ HR
        </Button>
      }
    >
      <EscalateBanner open={showEscalate} onClose={() => setShowEscalate(false)} />

      {error && (
        <div className="mx-4 mt-3 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <MessageList
        messages={messages}
        streamingContent={streamingContent}
        isStreaming={isStreaming}
      />

      {!isStreaming && messages.length <= 1 && (
        <TopicChips
          topics={SUGGESTED_QUESTIONS}
          onSelect={handleTopicSelect}
          disabled={isStreaming}
        />
      )}

      <ChatComposer
        value={input}
        onChange={setInput}
        onSend={handleSend}
        disabled={isStreaming}
      />
    </AppToolShell>
  );
}
