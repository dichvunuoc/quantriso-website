import { findFallbackAnswer } from '@/lib/onboarding/knowledge';
import { buildSystemPrompt } from '@/lib/onboarding/prompts';
import { getSession, saveSession } from '@/lib/onboarding/storage';
import type { ChatMessage, OnboardingSession } from '@/lib/onboarding/types';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const MAX_MESSAGES = 20;

const ChatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(8000),
      })
    )
    .min(1)
    .max(MAX_MESSAGES),
  sessionId: z.string().uuid().optional(),
});

async function persistSession(
  sessionId: string | undefined,
  messages: ChatMessage[]
): Promise<void> {
  if (!sessionId) return;

  const now = new Date().toISOString();
  const existing = await getSession(sessionId);

  const record: OnboardingSession = {
    id: sessionId,
    messages,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };

  await saveSession(record);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ChatSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dữ liệu không hợp lệ.', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { messages, sessionId } = parsed.data;
    const recentMessages = messages.slice(-MAX_MESSAGES);
    const lastUserMessage = [...recentMessages]
      .reverse()
      .find((m) => m.role === 'user');

    const apiKey = process.env.DEEPSEEK_API_KEY;

    if (!apiKey) {
      const answer = lastUserMessage
        ? findFallbackAnswer(lastUserMessage.content)
        : 'Vui lòng nhập câu hỏi của bạn.';

      const updatedMessages: ChatMessage[] = [
        ...recentMessages,
        { role: 'assistant', content: answer },
      ];

      void persistSession(sessionId, updatedMessages);

      return NextResponse.json({
        content: answer,
        fallback: true,
      });
    }

    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: buildSystemPrompt() },
          ...recentMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        ],
        temperature: 0.5,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('DeepSeek API Error:', errorData);

      const answer = lastUserMessage
        ? findFallbackAnswer(lastUserMessage.content)
        : 'Đã có lỗi khi gọi AI. Vui lòng thử lại.';

      return NextResponse.json({
        content: answer,
        fallback: true,
      });
    }

    const reader = response.body?.getReader();
    if (!reader) {
      return NextResponse.json(
        { error: 'Không thể đọc luồng phản hồi từ AI.' },
        { status: 500 }
      );
    }

    const decoder = new TextDecoder('utf-8');
    let assistantContent = '';

    const stream = new ReadableStream({
      async start(controller) {
        let buffer = '';

        try {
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
                const chunk = data.choices?.[0]?.delta?.content ?? '';
                if (chunk) {
                  assistantContent += chunk;
                  controller.enqueue(
                    new TextEncoder().encode(`data: ${JSON.stringify({ content: chunk })}\n\n`)
                  );
                }
              } catch {
                // skip malformed chunks
              }
            }
          }

          controller.enqueue(new TextEncoder().encode('data: [DONE]\n\n'));
          controller.close();

          if (assistantContent) {
            const updatedMessages: ChatMessage[] = [
              ...recentMessages,
              { role: 'assistant', content: assistantContent },
            ];
            void persistSession(sessionId, updatedMessages);
          }
        } catch (err) {
          console.error('Stream error:', err);
          controller.error(err);
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Onboarding chat error:', error);
    return NextResponse.json(
      {
        error: 'Lỗi hệ thống khi xử lý tin nhắn.',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
