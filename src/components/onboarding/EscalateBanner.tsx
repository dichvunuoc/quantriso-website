'use client';

import { HR_CONTACT } from '@/lib/onboarding/types';
import { Mail, Phone, X } from 'lucide-react';

interface EscalateBannerProps {
  open: boolean;
  onClose: () => void;
}

export default function EscalateBanner({ open, onClose }: EscalateBannerProps) {
  if (!open) return null;

  return (
    <div className="mx-4 mb-3 p-4 bg-teal-50 border border-teal-200 rounded-xl relative">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 text-teal-600 hover:text-teal-800"
        aria-label="Đóng"
      >
        <X className="w-4 h-4" />
      </button>
      <h4 className="font-semibold text-teal-900 mb-2">Liên hệ Phòng Nhân sự</h4>
      <div className="space-y-1.5 text-sm text-teal-800">
        <p className="flex items-center gap-2">
          <Mail className="w-4 h-4 shrink-0" />
          <a href={`mailto:${HR_CONTACT.email}`} className="hover:underline">
            {HR_CONTACT.email}
          </a>
        </p>
        <p className="flex items-center gap-2">
          <Phone className="w-4 h-4 shrink-0" />
          {HR_CONTACT.hotline}
        </p>
        <p className="text-teal-700 text-xs mt-2">Giờ làm việc: {HR_CONTACT.hours}</p>
      </div>
    </div>
  );
}
