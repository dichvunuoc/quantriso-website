'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import FormField from '@/components/shared/FormField';
import { getAccentClasses } from '@/lib/design-tokens';
import { Loader2, Mail, CheckCircle } from 'lucide-react';

const accent = getAccentClasses('assessment');

interface EmailReportFormProps {
  assessmentId: string;
}

export default function EmailReportForm({ assessmentId }: EmailReportFormProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Vui lòng nhập email');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/assessment/send-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assessmentId, email, name: name || undefined }),
      });

      const data = await res.json();
      if (!res.ok || !data.emailSent) {
        throw new Error(data.error || data.message || 'Gửi email thất bại');
      }

      setSent(true);
      setEmailSent(true);
      setMessage(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  if (sent && emailSent) {
    return (
      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/40 rounded-xl p-6 text-center">
        <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400 mx-auto mb-3" />
        <p className="font-semibold text-green-800 dark:text-green-300 mb-1">Yêu cầu đã được ghi nhận!</p>
        <p className="text-sm text-green-700 dark:text-green-400">{message}</p>
      </div>
    );
  }

  return (
    <div className={`${accent.bgLight} border ${accent.border} rounded-xl p-6`}>
      <div className="flex items-center gap-2 mb-4">
        <Mail className={`w-5 h-5 ${accent.icon}`} />
        <h3 className="font-semibold text-gray-900 dark:text-slate-100">Nhận báo cáo PDF qua email</h3>
      </div>
      <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
        Nhập email để nhận báo cáo chi tiết kèm roadmap và đề xuất công cụ.
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <FormField label="Họ tên (tùy chọn)" htmlFor="contactName">
          <Input
            id="contactName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Văn A"
            className="h-12"
          />
        </FormField>
        <FormField label="Email" htmlFor="email" required error={error}>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@congty.vn"
            className="h-12"
            required
            aria-describedby={error ? 'email-error' : undefined}
          />
        </FormField>
        <Button
          type="submit"
          disabled={loading}
          className={`w-full ${accent.buttonPrimary}`}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Đang gửi...
            </>
          ) : (
            <>
              <Mail className="w-4 h-4 mr-2" />
              Gửi báo cáo PDF
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
