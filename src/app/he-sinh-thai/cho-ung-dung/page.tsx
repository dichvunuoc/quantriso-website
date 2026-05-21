"use client";
import { useState } from 'react';
import { Search } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { AppCategory, APP_CATEGORY_NAMES, APP_CATEGORY_ORDER, MINI_APPS, MiniApp } from '@/data/appsData';
import { AppCard } from '@/components/he-sinh-thai/cho-ung-dung/AppCard';

const categories = [
  { id: 'all', name: 'Tất cả', count: Object.values(MINI_APPS).flat().length },
  ...APP_CATEGORY_ORDER.map((key) => ({
    id: key,
    name: APP_CATEGORY_NAMES[key],
    count: MINI_APPS[key].length,
  })),
];

// Featured MINI_APPS: take the first app from each category
const featuredApps: (MiniApp & { category: AppCategory })[] = APP_CATEGORY_ORDER.map((category) => ({
  ...MINI_APPS[category][0],
  category,
}));

const AppGalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getAllApps = (): (MiniApp & { category: AppCategory })[] => {
    return APP_CATEGORY_ORDER.flatMap((category) =>
      MINI_APPS[category].map((app) => ({ ...app, category }))
    );
  };

  const getFilteredApps = (): (MiniApp & { category: AppCategory })[] => {
    const allApps =
      activeCategory === 'all'
        ? getAllApps()
        : (MINI_APPS[activeCategory as AppCategory] || []).map((app) => ({
            ...app,
            category: activeCategory as AppCategory,
          }));
    return allApps.filter(
      (app) =>
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 pt-[180px] pb-16">
        <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-white/5 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)] bg-[size:60px_60px]"></div>
        </div>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            CHỢ ỨNG DỤNG
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Tích hợp những công cụ tốt nhất giúp vận hành kinh doanh hiệu quả
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-12">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm ứng dụng"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white w-full pl-12 pr-4 py-4 rounded-xl border-0 shadow-lg text-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
            />
          </div>

          {/* Featured Apps Carousel */}
          <div className="relative max-w-6xl mx-auto">
            <h3 className="text-2xl font-semibold text-white mb-6">Ứng dụng nổi bật</h3>
            <Carousel className="w-full">
              <CarouselContent className="-ml-2 md:-ml-4">
                {featuredApps.map((app, index) => (
                    <CarouselItem key={app.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4 py-2">
                      <AppCard app={app} category={app.category} index={index} className="shadow-lg hover:shadow-xl" />
                    </CarouselItem>
                  ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex text-white" />
              <CarouselNext className="hidden md:flex text-white" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4">Bộ sưu tập</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      activeCategory === category.id
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-sm bg-gray-200 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Apps Grid */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {categories.find(c => c.id === activeCategory)?.name || 'Tất cả ứng dụng'}
              </h2>
              <p className="text-gray-600">
                {getFilteredApps().length} ứng dụng được tìm thấy
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {getFilteredApps().map((app, index) => (
                <AppCard key={app.id} app={app} category={app.category} index={index} />
              ))}
            </div>

            {getFilteredApps().length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Không tìm thấy ứng dụng
                </h3>
                <p className="text-gray-600">
                  Hãy thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppGalleryPage;