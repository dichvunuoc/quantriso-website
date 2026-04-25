import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt, contentType, tone } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Vui lòng cung cấp yêu cầu/chủ đề nội dung.' }, { status: 400 });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Chưa cấu hình DEEPSEEK_API_KEY trong biến môi trường.' },
        { status: 500 }
      );
    }

    const systemPrompt = `Bạn là một Content Creator & Copywriter chuyên nghiệp, một chuyên gia tạo ra các nội dung thu hút và chuẩn SEO.
Nhiệm vụ của bạn là sáng tạo nội dung xuất sắc dựa trên yêu cầu sau.
Loại nội dung yêu cầu: ${contentType || 'Bài viết đa năng'}
Giọng điệu (Tone of voice): ${tone || 'Chuyên nghiệp, rõ ràng'}

Hãy trả về nội dung trực tiếp bằng định dạng Markdown (có tiêu đề lớn, in đậm, phân đoạn rõ ràng). Tuyệt đối không trả lời lan man kiểu "Vâng, dưới đây là bài viết...", chỉ xuất ra bài viết cuối cùng.`;

    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('DeepSeek API Error:', errorData);
      return NextResponse.json(
        { error: `Lỗi từ DeepSeek: ${response.statusText}`, details: errorData },
        { status: response.status }
      );
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error: any) {
    console.error('Content Generation Error:', error);
    return NextResponse.json(
      { error: 'Lỗi hệ thống khi gọi API DeepSeek.', details: error.message },
      { status: 500 }
    );
  }
}
