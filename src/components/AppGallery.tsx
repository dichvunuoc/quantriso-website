"use client";
import { useState } from 'react';
import {
  Briefcase,
  Users,
  User,
  Boxes,
  ClipboardList,
  BarChart2,
  ShoppingCart,
  Factory,
} from 'lucide-react';

const apps = [
  { id: 1, name: 'Kế toán', description: 'Quản lý tài chính', category: 'finance', color: 'from-blue-500 to-blue-600', icon: Briefcase },
  { id: 2, name: 'CRM', description: 'Quản lý quan hệ khách hàng', category: 'business', color: 'from-green-500 to-green-600', icon: Users },
  { id: 3, name: 'HRM', description: 'Quản lý nguồn nhân lực', category: 'business', color: 'from-purple-500 to-purple-600', icon: User },
  { id: 4, name: 'Inventory', description: 'Quản lý tồn kho thông minh', category: 'logistics', color: 'from-orange-500 to-orange-600', icon: Boxes },
  { id: 5, name: 'Project Manager', description: 'Quản lý dự án hiệu quả', category: 'productivity', color: 'from-red-500 to-red-600', icon: ClipboardList },
  { id: 6, name: 'Analytics', description: 'Phân tích dữ liệu thông minh', category: 'analytics', color: 'from-teal-500 to-teal-600', icon: BarChart2 },
  { id: 7, name: 'E-Commerce', description: 'Nền tảng thương mại điện tử', category: 'business', color: 'from-pink-500 to-pink-600', icon: ShoppingCart },
  { id: 8, name: 'Manufacturing', description: 'Quản lý quy trình sản xuất', category: 'manufacturing', color: 'from-indigo-500 to-indigo-600', icon: Factory },
  { id: 9, name: 'Helpdesk', description: 'Hỗ trợ khách hàng đa kênh', category: 'productivity', color: 'from-yellow-500 to-yellow-600', icon: Users },
  { id: 10, name: 'Document Management', description: 'Quản lý tài liệu và hợp đồng', category: 'productivity', color: 'from-gray-500 to-gray-600', icon: ClipboardList },
  { id: 11, name: 'Marketing Automation', description: 'Tự động hóa tiếp thị', category: 'business', color: 'from-fuchsia-500 to-fuchsia-600', icon: BarChart2 },
  { id: 12, name: 'Customer Portal', description: 'Cổng thông tin khách hàng', category: 'business', color: 'from-lime-500 to-lime-600', icon: Users },
  { id: 13, name: 'Asset Management', description: 'Quản lý tài sản doanh nghiệp', category: 'logistics', color: 'from-cyan-500 to-cyan-600', icon: Boxes },
  { id: 14, name: 'Workflow Automation', description: 'Tự động hóa quy trình', category: 'productivity', color: 'from-emerald-500 to-emerald-600', icon: ClipboardList },
];

const categories = [
  { id: 'all', name: 'Tất cả', count: apps.length },
  { id: 'finance', name: 'Tài chính', count: apps.filter(a => a.category === 'finance').length },
  { id: 'business', name: 'Kinh doanh', count: apps.filter(a => a.category === 'business').length },
  { id: 'logistics', name: 'Logistics', count: apps.filter(a => a.category === 'logistics').length },
  { id: 'productivity', name: 'Năng suất', count: apps.filter(a => a.category === 'productivity').length },
  { id: 'analytics', name: 'Phân tích', count: apps.filter(a => a.category === 'analytics').length },
  { id: 'manufacturing', name: 'Sản xuất', count: apps.filter(a => a.category === 'manufacturing').length },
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
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-200">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Không tìm thấy ứng dụng phù hợp? Chúng tôi có thể phát triển riêng cho bạn.</p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Yêu cầu phát triển ứng dụng
          </button>
        </div>
      </div>
    </section>
  );
};

export default AppGallery;
