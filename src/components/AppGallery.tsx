"use client";
import { useState } from 'react';
import { MINI_APPS, MiniApp } from "@/data/appsData";
import Link from 'next/link';


// Flatten MINI_APPS to a single array with category info

const categoryColorGradients: Record<string, string> = {
  finance: 'from-blue-500 to-blue-600',
  business: 'from-green-500 to-green-600',
  logistics: 'from-orange-500 to-orange-600',
  productivity: 'from-red-500 to-red-600',
  analytics: 'from-teal-500 to-teal-600',
  manufacturing: 'from-indigo-500 to-indigo-600',
  education: 'from-cyan-500 to-cyan-600',
};

const apps: (MiniApp & { category: string; color: string })[] = Object.entries(MINI_APPS).flatMap(([category, apps]) =>
  apps.map(app => ({
    ...app,
    category,
    color: categoryColorGradients[category] || app.color || 'from-gray-500 to-gray-600',
  }))
);

const categoryNames: Record<string, string> = {
  finance: 'Tài chính',
  business: 'Kinh doanh',
  hr: 'Nhân sự',
  office: 'Văn phòng số',
  manufacturing: 'Sản xuất',
  education: 'Giáo dục',
};

const categories = [
  { id: 'all', name: 'Tất cả', count: apps.length },
  ...Object.keys(MINI_APPS).map(key => ({
    id: key,
    name: categoryNames[key] || key,
    count: apps.filter(a => a.category === key).length
  }))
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
          {filteredApps.map((app, index) => {
            const LucideIcon = app.icon;
            return (
              <div 
                key={app.id}
                className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-gray-100 hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* App Icon & Info Row */}
                <Link href={`/he-sinh-thai/cho-ung-dung/${app.id}`} key={app.id}>
                  <div className="flex items-center justify-between gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${app.color} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                      <LucideIcon size={32} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                        {app.name}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed truncate">
                        {app.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Không tìm thấy ứng dụng phù hợp? Chúng tôi có thể phát triển riêng cho bạn.</p>
          <Link href={"/contact"}>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Yêu cầu phát triển ứng dụng
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AppGallery;
