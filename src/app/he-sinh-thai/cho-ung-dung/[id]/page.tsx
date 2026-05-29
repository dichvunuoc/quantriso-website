
"use client";
import AppContent from "@/components/he-sinh-thai/cho-ung-dung/AppContent";
import AppHero from "@/components/he-sinh-thai/cho-ung-dung/AppHero";
import { MINI_APPS } from "@/data/appsData";
import { use } from "react";

const Index = ({ params }: { params: Promise<{ id: number }> }) => {
  const { id } = use(params);
  const appData = Object.values(MINI_APPS).flat().find((app) => app.id === Number(id));
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-header transition-colors duration-300">
      {appData&&<div className="max-w-6xl mx-auto px-4 py-6">
        <AppHero appData={appData} />
        <AppContent appData={appData} />
      </div>}
    </div>
  );
};

export default Index;
