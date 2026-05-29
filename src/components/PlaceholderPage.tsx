import Link from 'next/link';
import { ArrowLeft, Construction } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PlaceholderPageProps {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}

export default function PlaceholderPage({
  title,
  description = 'Trang này đang được xây dựng. Vui lòng quay lại sau hoặc liên hệ với chúng tôi để biết thêm chi tiết.',
  backHref = '/',
  backLabel = 'Về trang chủ',
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-header flex items-center justify-center px-4 transition-colors duration-300">
      <div className="max-w-lg w-full text-center">
        <div className="bg-white dark:bg-slate-900/80 rounded-xl shadow-lg border border-gray-200 dark:border-slate-800/60 p-8 md:p-12 transition-colors duration-300">
          <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950/40 rounded-full flex items-center justify-center mx-auto mb-6">
            <Construction className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-slate-100 mb-3">
            {title}
          </h1>
          <p className="text-gray-600 dark:text-slate-400 mb-8 leading-relaxed">{description}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="brand" size="lg" asChild>
              <Link href={backHref}>
                <ArrowLeft className="w-4 h-4" />
                {backLabel}
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">Liên hệ tư vấn</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
