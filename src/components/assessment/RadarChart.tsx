'use client';

import { useEffect, useState } from 'react';
import {
  Radar,
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import type { CategoryScore } from '@/lib/assessment/types';

interface RadarChartProps {
  categoryScores: CategoryScore[];
  benchmark?: number;
}

export default function RadarChart({ categoryScores, benchmark }: RadarChartProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const gridStroke = isDark ? '#334155' : '#e2e8f0';
  const tickFill = isDark ? '#94a3b8' : '#64748b';
  const radiusTickFill = isDark ? '#64748b' : '#94a3b8';

  const data = categoryScores.map((cs) => ({
    subject: cs.label.replace('AI Readiness', 'AI').replace('Hạ tầng công nghệ', 'Hạ tầng'),
    score: cs.score,
    benchmark: benchmark ?? 50,
  }));

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadar data={data} cx="50%" cy="50%" outerRadius="75%">
          <PolarGrid stroke={gridStroke} />
          <PolarAngleAxis dataKey="subject" tick={{ fill: tickFill, fontSize: 11 }} />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: radiusTickFill, fontSize: 10 }}
          />
          {benchmark !== undefined && (
            <Radar
              name="Benchmark ngành"
              dataKey="benchmark"
              stroke="#94a3b8"
              fill="#94a3b8"
              fillOpacity={0.15}
              strokeDasharray="4 4"
            />
          )}
          <Radar
            name="Điểm của bạn"
            dataKey="score"
            stroke="#2563eb"
            fill="#2563eb"
            fillOpacity={0.35}
            strokeWidth={2}
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
}
