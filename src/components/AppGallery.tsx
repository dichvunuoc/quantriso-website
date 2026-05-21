"use client";
import { useState } from 'react';
import { APP_CATEGORY_NAMES, APP_CATEGORY_ORDER, AppCategory, MINI_APPS, MiniApp } from "@/data/appsData";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppCard } from '@/components/he-sinh-thai/cho-ung-dung/AppCard';


// Flatten MINI_APPS to a single array with category info

const apps: (MiniApp & { category: AppCategory })[] = APP_CATEGORY_ORDER.flatMap((category) =>
  MINI_APPS[category].map((app) => ({
    ...app,
    category,
  }))
);

const categories = [
  { id: 'all', name: 'Tất cả', count: apps.length },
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
    <section id="apps" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Chợ ứng dụng quản trị
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Khám phá bộ giải pháp quản trị toàn diện, được thiết kế cho doanh nghiệp Việt Nam
          </p>
        </div>

        {/* Filter Tabs - Monday.com style */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
              }`}
            >
              <span className="relative z-10">{category.name}</span>
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                activeCategory === category.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-500'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Apps Grid - Monday.com inspired */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredApps.map((app, index) => (
            <AppCard key={app.id} app={app} category={app.category} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Không tìm thấy ứng dụng phù hợp? Chúng tôi có thể phát triển riêng cho bạn.</p>
          <Link href="/contact">
            <Button variant="brand" size="lg" className="rounded-2xl">
              Yêu cầu phát triển ứng dụng
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AppGallery;
