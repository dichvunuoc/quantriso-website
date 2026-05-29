'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getAccentClasses, type AccentKey } from '@/lib/design-tokens';
import { scrollElementToTop } from '@/lib/scrollToTop';

interface AppToolShellProps {
  title: string;
  subtitle?: string;
  accentKey: AccentKey;
  backHref?: string;
  backLabel?: string;
  maxWidth?: '3xl' | '4xl' | '6xl';
  progress?: number;
  /** When this value changes, scroll the tool into view (e.g. wizard step or tab id). */
  scrollKey?: string | number;
  headerExtra?: React.ReactNode;
  belowHeader?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  fixedHeight?: boolean;
}

const maxWidthClasses = {
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  '6xl': 'max-w-6xl',
};

export default function AppToolShell({
  title,
  subtitle,
  accentKey,
  backHref,
  backLabel = 'Quay lại',
  maxWidth = '4xl',
  progress,
  scrollKey,
  headerExtra,
  belowHeader,
  footer,
  children,
  className,
  contentClassName,
  fixedHeight,
}: AppToolShellProps) {
  const accent = getAccentClasses(accentKey);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollKey === undefined) return;
    scrollElementToTop(rootRef.current);
  }, [scrollKey]);

  return (
    <div
      ref={rootRef}
      style={{ scrollMarginTop: 'var(--header-height)' }}
      className={cn(
        'min-h-screen bg-gray-50 dark:bg-slate-950 flex justify-center py-8 px-4 pt-header transition-colors duration-300',
        className
      )}
    >
      <div
        className={cn(
          'w-full flex flex-col',
          maxWidthClasses[maxWidth],
          fixedHeight && 'h-[calc(100vh-120px)] max-h-[800px]'
        )}
      >
        <div className="bg-white dark:bg-slate-900/80 rounded-xl shadow-lg border border-gray-200 dark:border-slate-800/60 overflow-hidden flex flex-col flex-1 min-h-0 transition-colors duration-300">
          <div
            className={cn(
              accent.headerGradient,
              'px-6 py-5 text-white shrink-0'
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                {backHref && (
                  <Link
                    href={backHref}
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white mb-2 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {backLabel}
                  </Link>
                )}
                <h1 className="text-2xl font-bold truncate">{title}</h1>
                {subtitle && (
                  <p className="text-sm text-white/80 mt-1">{subtitle}</p>
                )}
              </div>
              {headerExtra}
            </div>
            {progress !== undefined && (
              <div className="mt-4">
                <div className="flex justify-between text-xs text-white/80 mb-1">
                  <span>Tiến độ</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div
                    className={cn('h-full rounded-full transition-all duration-300', accent.progressBar)}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          {belowHeader}
          <div
            className={cn(
              'p-6 md:p-8 flex-1 min-h-0',
              fixedHeight && 'overflow-hidden flex flex-col',
              contentClassName
            )}
          >
            {children}
          </div>
          {footer}
        </div>
      </div>
    </div>
  );
}
