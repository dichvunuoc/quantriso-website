'use client';

import Link from 'next/link';
import { TrendingUp, TrendingDown, AlertTriangle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import RadarChart from './RadarChart';
import RoadmapSection from './RoadmapSection';
import ToolRecommendations from './ToolRecommendations';
import SectionCard from '@/components/shared/SectionCard';
import { getAccentClasses } from '@/lib/design-tokens';
import EmailReportForm from './EmailReportForm';
import type { AIAnalysis, ScoringResult } from '@/lib/assessment/types';

const accent = getAccentClasses('assessment');

interface ResultsDashboardProps {
  assessmentId: string;
  scoring: ScoringResult;
  analysis: AIAnalysis;
  companyName: string;
}

const MATURITY_COLORS: Record<number, string> = {
  1: 'from-gray-500 to-gray-600',
  2: 'from-blue-400 to-blue-500',
  3: 'from-indigo-500 to-indigo-600',
  4: 'from-purple-500 to-purple-600',
  5: 'from-emerald-500 to-teal-600',
};

export default function ResultsDashboard({
  assessmentId,
  scoring,
  analysis,
  companyName,
}: ResultsDashboardProps) {
  const gradientClass = MATURITY_COLORS[scoring.maturity.level] ?? MATURITY_COLORS[1];

  return (
    <div className="space-y-8">
      {/* Score header */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className={`bg-gradient-to-br ${gradientClass} rounded-2xl p-8 text-white`}>
          <p className="text-sm opacity-90 mb-1">Điểm năng lực công nghệ</p>
          <p className="text-6xl font-bold mb-2">{scoring.overallScore}</p>
          <p className="text-lg opacity-90">/100 điểm</p>
          <div className="mt-4 inline-block bg-white/20 backdrop-blur px-4 py-2 rounded-full">
            <span className="font-semibold">
              Level {scoring.maturity.level} — {scoring.maturity.label}
            </span>
          </div>
          <p className="text-sm opacity-80 mt-3">{scoring.maturity.description}</p>
        </div>

        <SectionCard className="p-0">
          <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="font-semibold text-gray-900 dark:text-slate-100">So sánh benchmark ngành</p>
            <div className="flex items-center gap-1 text-sm">
              {scoring.benchmark.delta >= 0 ? (
                <>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-green-600 font-medium">+{scoring.benchmark.delta}</span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-4 h-4 text-red-500" />
                  <span className="text-red-500 font-medium">{scoring.benchmark.delta}</span>
                </>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-slate-400">Điểm của bạn</span>
              <span className="font-semibold">{scoring.overallScore}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-slate-400">Trung bình ngành</span>
              <span className="font-semibold text-gray-500 dark:text-slate-400">{scoring.benchmark.industryAverage}</span>
            </div>
          </div>
          <div className="mt-6">
            <RadarChart
              categoryScores={scoring.categoryScores}
              benchmark={scoring.benchmark.industryAverage}
            />
          </div>
          </div>
        </SectionCard>
      </div>

      {/* Category scores */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {scoring.categoryScores.map((cs) => (
          <div
            key={cs.category}
            className="bg-white dark:bg-slate-900/40 border border-gray-200 dark:border-slate-800/60 rounded-xl p-4 text-center"
          >
            <p className={`text-2xl font-bold ${accent.text}`}>{cs.score}</p>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 leading-tight">{cs.label}</p>
          </div>
        ))}
      </div>

      <SectionCard
        title="Tóm tắt điều hành"
        icon={<Sparkles className={`w-5 h-5 ${accent.icon}`} />}
      >
        <p className="text-gray-700 dark:text-slate-300 leading-relaxed whitespace-pre-line -mt-2">
          {analysis.executiveSummary}
        </p>
      </SectionCard>

      {/* Weaknesses */}
      <div className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/40 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          3 điểm yếu chính
        </h3>
        <div className="space-y-4">
          {analysis.topWeaknesses.map((w, i) => (
            <div key={i} className="bg-white dark:bg-slate-900/60 rounded-xl p-4 border border-red-100 dark:border-red-900/30">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="font-semibold text-gray-900 dark:text-slate-100">{w.area}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">{w.description}</p>
              <p className="text-xs text-red-600 dark:text-red-400">{w.impact}</p>
            </div>
          ))}
        </div>
      </div>

      <RoadmapSection items={analysis.roadmap6Months} />
      <ToolRecommendations tools={analysis.toolRecommendations} />

      {/* QTS services */}
      {analysis.qtsServiceSuggestions.length > 0 && (
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-4">Đề xuất dịch vụ QUANTRISO</h3>
          <div className="space-y-3">
            {analysis.qtsServiceSuggestions.map((s, i) => (
              <div key={i} className="bg-white/10 rounded-lg p-4">
                <p className="font-medium">{s.service}</p>
                <p className="text-sm opacity-90 mt-1">{s.reason}</p>
              </div>
            ))}
          </div>
          <Link href="/contact">
            <Button className="mt-4 bg-white text-blue-700 hover:bg-blue-50 dark:bg-slate-100 dark:text-blue-800 dark:hover:bg-white">
              Đặt lịch tư vấn miễn phí
            </Button>
          </Link>
        </div>
      )}

      <EmailReportForm assessmentId={assessmentId} />

      <p className="text-center text-xs text-gray-400 dark:text-slate-500">
        Báo cáo cho {companyName} — QUANTRISO AI Assessment
      </p>
    </div>
  );
}
