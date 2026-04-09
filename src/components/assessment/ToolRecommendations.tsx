'use client';

import { Wrench } from 'lucide-react';
import type { ToolRecommendation } from '@/lib/assessment/types';
import { cn } from '@/lib/utils';

interface ToolRecommendationsProps {
  tools: ToolRecommendation[];
}

const priorityColors = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-gray-100 text-gray-600',
};

const priorityLabels = {
  high: 'Ưu tiên cao',
  medium: 'Trung bình',
  low: 'Thấp',
};

export default function ToolRecommendations({ tools }: ToolRecommendationsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        <Wrench className="w-5 h-5 text-blue-600" />
        Đề xuất công cụ phù hợp
      </h3>
      <div className="grid md:grid-cols-2 gap-4">
        {tools.map((tool, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-xl p-4 bg-white hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <p className="font-semibold text-gray-900">{tool.name}</p>
                <p className="text-xs text-gray-500">{tool.category}</p>
              </div>
              <span
                className={cn(
                  'text-xs px-2 py-0.5 rounded-full font-medium shrink-0',
                  priorityColors[tool.priority]
                )}
              >
                {priorityLabels[tool.priority]}
              </span>
            </div>
            <p className="text-sm text-gray-600">{tool.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
