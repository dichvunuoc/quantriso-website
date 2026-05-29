"use client";
import { useState } from 'react';
import { APP_CATEGORY_NAMES, APP_CATEGORY_ORDER, AppCategory, MINI_APPS, MiniApp } from "@/data/appsData";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppCard } from '@/components/he-sinh-thai/cho-ung-dung/AppCard';
import { cn } from '@/lib/utils';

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
    <section id="apps" className="py-24 bg-slate-50/40 dark:bg-slate-900/20 border-y border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] glow-orb rounded-full pointer-events-none opacity-30" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] glow-orb-cyan rounded-full pointer-events-none opacity-25" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-14 space-y-4">
          <div className="section-label mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Hệ sinh thái đa năng
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            Chợ ứng dụng nghiệp vụ chuyên sâu
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Không còn phần mềm cồng kềnh. Lựa chọn và tích hợp tức thì các mini-app theo đúng nhu cầu vận hành.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-2.5 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "app-filter-pill relative flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-250",
                activeCategory === category.id
                  ? "app-filter-pill--active text-white"
                  : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 hover:border-blue-200 dark:hover:border-blue-800/40 hover:text-slate-700 dark:hover:text-slate-200"
              )}
            >
              <span>{category.name}</span>
              <span className={cn(
                "rounded px-1.5 py-0.5 text-[10px] font-bold",
                activeCategory === category.id
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              )}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {filteredApps.map((app, index) => (
            <AppCard key={app.id} app={app} category={app.category} index={index} />
          ))}
        </div>

        <div className="mt-14 enterprise-card p-8 rounded-2xl max-w-3xl mx-auto text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
          <h4 className="text-slate-900 dark:text-slate-100 font-extrabold mb-2 text-base sm:text-lg">
            Doanh nghiệp có quy trình nghiệp vụ đặc thù?
          </h4>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto mb-6 font-medium">
            Đội chuyên gia sẵn sàng khảo sát, thiết kế và phát triển mini-app tùy biến — tích hợp mượt mà vào hệ thống của bạn trong thời gian tối ưu.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-xl bg-blue-600 hover:bg-blue-700 border-0 text-white font-bold cursor-pointer shadow-lg shadow-blue-500/10">
              Liên hệ khảo sát nhu cầu
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AppGallery;
