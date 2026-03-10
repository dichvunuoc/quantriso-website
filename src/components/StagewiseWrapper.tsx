'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const StagewiseToolbar = dynamic(
  () => import('@stagewise/toolbar-next').then((mod) => ({ default: mod.StagewiseToolbar })),
  { ssr: false }
);

export default function StagewiseWrapper() {
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    const loadPlugin = async () => {
      const ReactPlugin = (await import('@stagewise-plugins/react')).default;
      setConfig({ plugins: [ReactPlugin] });
    };
    loadPlugin();
  }, []);

  if (!config) return null;

  return <StagewiseToolbar config={config} />;
} 