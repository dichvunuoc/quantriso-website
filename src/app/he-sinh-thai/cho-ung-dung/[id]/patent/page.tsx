'use client';

import { use } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PatentChatWizard from '@/components/patent/PatentChatWizard';

export default function PatentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  if (id !== '24') {
    return (
      <div className="min-h-screen bg-gray-50 pt-header py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Trợ lý Sáng chế không khả dụng cho ứng dụng này.
        </h2>
        <Button variant="brand" className="mt-4" asChild>
          <Link href={`/he-sinh-thai/cho-ung-dung/${id}`}>Quay lại</Link>
        </Button>
      </div>
    );
  }

  return <PatentChatWizard />;
}
