import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateAssessmentPdf } from '@/lib/assessment/pdfReport';
import { sendAssessmentReportEmail } from '@/lib/assessment/sendEmail';
import { getAssessment, updateAssessmentEmail } from '@/lib/assessment/storage';

const SendReportSchema = z.object({
  assessmentId: z.string().uuid(),
  email: z.string().email('Email không hợp lệ'),
  name: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = SendReportSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ' },
        { status: 400 }
      );
    }

    const { assessmentId, email, name } = parsed.data;
    const record = await getAssessment(assessmentId);

    if (!record) {
      return NextResponse.json(
        { error: 'Không tìm thấy kết quả đánh giá.' },
        { status: 404 }
      );
    }

    const pdfBuffer = await generateAssessmentPdf(record);

    const emailResult = await sendAssessmentReportEmail(
      record,
      email,
      pdfBuffer,
      name
    );

    await updateAssessmentEmail(assessmentId, email, name);

    if (!emailResult.success) {
      return NextResponse.json(
        {
          success: false,
          emailSent: false,
          error: emailResult.error ?? 'Không thể gửi email',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      emailSent: true,
      message: 'Báo cáo PDF đã được gửi đến email của bạn.',
      messageId: emailResult.messageId,
    });
  } catch (error) {
    console.error('Send report error:', error);
    return NextResponse.json(
      { error: 'Lỗi hệ thống khi gửi báo cáo.' },
      { status: 500 }
    );
  }
}
