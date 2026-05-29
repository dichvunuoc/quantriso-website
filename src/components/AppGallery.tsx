"use client";
import { useState } from 'react';
import { APP_CATEGORY_NAMES, APP_CATEGORY_ORDER, AppCategory, MINI_APPS, MiniApp } from "@/data/appsData";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppCard } from '@/components/he-sinh-thai/cho-ung-dung/AppCard';
import { cn } from '@/lib/utils';

// Flatten MINI_APPS to a single array with category info
const apps: (MiniApp & { category: AppCategory })[] = APP_CATEGORY_ORDER.flatMap((category) =>
  MINI_APPS[category].map((app) => ({
    ...app,
    category,
  }))
);

const categories = [
  { id: 'all', name: 'Tất cả ứng dụng', count: apps.length },
  ...APP_CATEGORY_ORDER.map((key) => ({
    id: key,
    name: APP_CATEGORY_NAMES[key],
    count: apps.filter((a) => a.category === key).length,
  })),
];

const AppGallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredApps = activeCategory === 'all' 
    ? apps 
    : apps.filter(app => app.category === activeCategory);

  return (
    <section id="apps" className="py-24 bg-gradient-to-b from-[#f3f7fe] via-white to-[#f0f4ff] dark:from-[#030712] dark:via-slate-900/60 dark:to-[#030712] border-y border-blue-100 dark:border-slate-800/80 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] glow-orb-cyan opacity-[0.22] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] glow-orb opacity-[0.22] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-slate-950 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 tracking-wider uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>🔌 Hệ sinh thái đa năng</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-slate-50 tracking-tight leading-tight">
            Chợ ứng dụng nghiệp vụ chuyên sâu
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium">
            Không còn phần mềm cồng kềnh. Lựa chọn và tích hợp tức thì các mini-app theo đúng nhu cầu vận hành thực tế của tổ chức.
          </p>
        </div>

        {/* Modern Filter Pill Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "app-filter-pill relative flex cursor-pointer items-center space-x-2 rounded-xl border px-5 py-2.5 text-sm font-bold transition-all duration-300 hover:scale-[1.02]",
                activeCategory === category.id
                  ? "app-filter-pill--active text-white"
                  : "app-filter-pill--inactive bg-[#ffffff] text-slate-700 hover:bg-blue-50 hover:text-blue-700 border-slate-200 dark:text-slate-200"
              )}
            >
              <span>{category.name}</span>
              <span className={cn(
                "rounded-md px-2 py-0.5 text-[10px] font-extrabold transition-colors",
                activeCategory === category.id
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-700/80 dark:text-slate-300"
              )}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Apps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {filteredApps.map((app, index) => (
            <AppCard key={app.id} app={app} category={app.category} index={index} />
          ))}
        </div>

        {/* Bottom Callout Card */}
        <div className="mt-16 text-center bg-white dark:bg-slate-900/80 border border-blue-200/80 dark:border-slate-800/80 p-8 rounded-3xl max-w-3xl mx-auto shadow-[0_15px_40px_rgba(18,81,249,0.06)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.3)] hover:border-blue-400 dark:hover:border-blue-500/50 backdrop-blur-md relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
          <h4 className="text-slate-950 dark:text-slate-50 font-extrabold mb-2 text-base sm:text-lg">
            Doanh nghiệp có quy trình nghiệp vụ đặc thù?
          </h4>
          <p className="text-slate-700 dark:text-slate-350 text-sm max-w-xl mx-auto mb-6 font-medium">
            Đội ngũ chuyên gia của chúng tôi sẵn sàng đồng hành khảo sát, thiết kế và phát triển các mini-app tùy biến riêng biệt để tích hợp mượt mà vào hệ thống của bạn trong thời gian tối ưu nhất.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-xl shadow-md hover:shadow-lg bg-blue-600 hover:bg-blue-700 text-white font-bold cursor-pointer transition-all duration-300">
              Liên hệ khảo sát nhu cầu
              <ArrowRight size={18} className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AppGallery;
