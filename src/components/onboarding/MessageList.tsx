'use client';

import ChatBubble from '@/components/shared/ChatBubble';
import type { ChatMessage } from '@/lib/onboarding/types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

interface MessageListProps {
  messages: ChatMessage[];
  streamingContent?: string;
  isStreaming?: boolean;
}

function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
        ul: ({ children }) => (
          <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>
        ),
        li: ({ children }) => <li>{children}</li>,
        strong: ({ children }) => (
          <strong className="font-semibold">{children}</strong>
        ),
        h1: ({ children }) => (
          <h3 className="font-bold text-base mb-2">{children}</h3>
        ),
        h2: ({ children }) => (
          <h4 className="font-bold text-sm mb-2">{children}</h4>
        ),
        h3: ({ children }) => (
          <h5 className="font-semibold text-sm mb-1">{children}</h5>
        ),
        hr: () => <hr className="my-3 border-slate-200 dark:border-slate-800" />,
        a: ({ href, children }) => (
          <a
            href={href}
            className="text-teal-650 dark:text-teal-400 font-bold underline hover:text-teal-850 dark:hover:text-teal-300 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            {children}
          </a>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

export default function MessageList({
  messages,
  streamingContent = '',
  isStreaming = false,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent, isStreaming]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 min-h-0">
      {messages.map((msg, idx) => (
        <ChatBubble
          key={idx}
          role={msg.role}
          accentKey="onboarding"
          className="mb-4"
          content={
            msg.role === 'assistant' ? (
              <MarkdownContent content={msg.content} />
            ) : (
              msg.content
            )
          }
        />
      ))}

      {isStreaming && (
        <ChatBubble
          role="assistant"
          accentKey="onboarding"
          className="mb-4"
          content={
            streamingContent ? (
              <MarkdownContent content={streamingContent} />
            ) : (
              <span className="flex items-center gap-2 text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang trả lời...
              </span>
            )
          }
        />
      )}

      <div ref={bottomRef} />
    </div>
  );
}
