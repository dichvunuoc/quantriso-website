import { Resend } from 'resend';
import type { AssessmentRecord } from './types';

function formatResendError(error: { message?: string; name?: string; statusCode?: number | null }): string {
  const message = error.message ?? 'Gửi email thất bại';

  if (message.includes('domain is not verified')) {
    return 'Domain email chưa được xác minh trên Resend. Vui lòng verify quantriso.vn tại resend.com/domains.';
  }
  if (message.includes('only send testing emails to your own email')) {
    return 'Tài khoản Resend test chỉ gửi được đến email đã đăng ký. Hãy verify domain để gửi cho khách hàng.';
  }

  return message;
}

export async function sendAssessmentReportEmail(
  record: AssessmentRecord,
  email: string,
  pdfBuffer: Buffer,
  contactName?: string
): Promise<{ success: boolean; error?: string; messageId?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !fromEmail) {
    console.warn('Resend not configured — skipping email send');
    return { success: false, error: 'Email chưa được cấu hình (thiếu RESEND_API_KEY hoặc RESEND_FROM_EMAIL)' };
  }

  const resend = new Resend(apiKey);
  const name = contactName || record.companyInfo.companyName;
  const score = record.scoring.overallScore;
  const maturity = record.scoring.maturity;

  const safeCompanyName = record.companyInfo.companyName
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: email,
    subject: `[QUANTRISO] Báo cáo Năng lực Công nghệ — ${record.companyInfo.companyName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Báo cáo Năng lực Công nghệ</h2>
        <p>Xin chào ${name},</p>
        <p>Cảm ơn bạn đã hoàn thành đánh giá năng lực công nghệ. Dưới đây là tóm tắt kết quả:</p>
        <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="font-size: 32px; font-weight: bold; color: #2563eb; margin: 0;">${score}/100</p>
          <p style="color: #64748b;">Level ${maturity.level} — ${maturity.label}</p>
        </div>
        <p>Báo cáo chi tiết đính kèm file PDF bao gồm roadmap 6 tháng, điểm yếu và đề xuất công cụ.</p>
        <p>Đội ngũ QUANTRISO sẵn sàng tư vấn miễn phí để giúp doanh nghiệp bạn nâng cao năng lực số.</p>
        <a href="https://quantriso.com/contact" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; margin-top: 16px;">
          Đặt lịch tư vấn
        </a>
        <p style="color: #94a3b8; font-size: 12px; margin-top: 32px;">QUANTRISO — Giải pháp số hóa & AI cho doanh nghiệp</p>
      </div>
    `,
    attachments: [
      {
        filename: `Bao-cao-nang-luc-${safeCompanyName || 'doanh-nghiep'}.pdf`,
        content: pdfBuffer,
      },
    ],
  });

  if (error) {
    console.error('Resend email error:', error);
    return {
      success: false,
      error: formatResendError(error),
    };
  }

  return { success: true, messageId: data?.id };
}
