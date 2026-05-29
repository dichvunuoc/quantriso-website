'use client';

import { Calendar } from 'lucide-react';
import type { RoadmapItem } from '@/lib/assessment/types';

interface RoadmapSectionProps {
  items: RoadmapItem[];
}

export default function RoadmapSection({ items }: RoadmapSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        Lộ trình cải thiện 6 tháng
      </h3>
      <div className="space-y-4">
        {items.map((item, i) => (
          <div
            key={i}
            className="border border-gray-200 dark:border-slate-800/60 rounded-xl p-5 bg-gradient-to-r from-white to-blue-50/30 dark:from-slate-900/40 dark:to-slate-900/20"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-blue-600 dark:bg-blue-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                {item.month}
              </span>
              <span className="font-semibold text-gray-900 dark:text-slate-100">{item.phase}</span>
            </div>
            <ul className="space-y-1.5 mb-3">
              {item.actions.map((action, j) => (
                <li key={j} className="text-sm text-gray-600 dark:text-slate-400 flex items-start gap-2">
                  <span className="text-blue-500 dark:text-blue-400 mt-0.5">•</span>
                  {action}
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-500 dark:text-slate-400 bg-white/80 dark:bg-slate-900/60 rounded-lg px-3 py-2">
              <span className="font-medium text-gray-700 dark:text-slate-300">Kết quả kỳ vọng:</span>{' '}
              {item.expectedOutcome}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
