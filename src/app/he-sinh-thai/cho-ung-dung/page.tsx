"use client";
import { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Calculator, Users, User, Package, CheckSquare, BarChart3, ShoppingCart, Factory, Star, Clock, DollarSign, Shield, GraduationCap, Building, TrendingUp, Briefcase, FileText, Settings, Repeat, Globe } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const categories = [
  { id: 'all', name: 'Tất cả', count: 32 },
  { id: 'finance', name: 'Tài chính', count: 8 },
  { id: 'business', name: 'Kinh doanh', count: 6 },
  { id: 'hr', name: 'Nhân sự', count: 5 },
  { id: 'office', name: 'Văn phòng số', count: 7 },
  { id: 'manufacturing', name: 'Sản xuất', count: 4 },
  { id: 'education', name: 'Giáo dục', count: 2 }
];

const featuredApps = [
  { id: 1, name: 'Marketing', description: 'Tự động hóa Marketing', icon: BarChart3, color: 'bg-red-500' },
  { id: 2, name: 'Kế toán', description: 'Kế toán doanh nghiệp', icon: Calculator, color: 'bg-blue-500' },
  { id: 3, name: 'CRM', description: 'Quản lý KH, bán hàng', icon: Users, color: 'bg-green-500' },
  { id: 4, name: 'Công việc', description: 'Quản lý công việc', icon: CheckSquare, color: 'bg-purple-500' },
  { id: 5, name: 'Bộ giải pháp Quản trị', description: 'Giải pháp quản trị nguồn lực', icon: Building, color: 'bg-orange-500' }
];

const apps: any = {
  finance: [
    { id: 1, name: 'Kế toán', description: 'Kế toán doanh nghiệp', icon: Calculator, color: 'bg-blue-500' },
    { id: 2, name: 'Kế toán cho HKD', description: 'Phần mềm kế toán online...', icon: BarChart3, color: 'bg-green-500' },
    { id: 3, name: 'Chữ ký số', description: 'Dịch vụ chữ ký số', icon: FileText, color: 'bg-purple-500' },
    { id: 4, name: 'Công thanh toán', description: 'Giải pháp tự động hóa nh...', icon: DollarSign, color: 'bg-teal-500' },
    { id: 5, name: 'Ngân hàng điện tử', description: 'Kết nối NH điện tử', icon: Building, color: 'bg-indigo-500' },
    { id: 6, name: 'MISA meinvoice', description: 'Hóa đơn điện tử', icon: FileText, color: 'bg-blue-600' },
    { id: 7, name: 'Kế toán cho HTX', description: 'Phần mềm kế toán online...', icon: TrendingUp, color: 'bg-green-600' },
    { id: 8, name: 'Thuế TNCN', description: 'Kê khai thuế TNCN', icon: FileText, color: 'bg-red-500' }
  ],
  business: [
    { id: 9, name: 'Marketing', description: 'Tự động hóa Marketing', icon: BarChart3, color: 'bg-red-500' },
    { id: 10, name: 'CRM', description: 'Quản lý KH, bán hàng', icon: Users, color: 'bg-blue-500' },
    { id: 11, name: 'Khuyến mại', description: 'Quản lý khuyến mại', icon: Star, color: 'bg-purple-500' },
    { id: 12, name: 'Cửa hàng', description: 'Quản lý cửa hàng', icon: ShoppingCart, color: 'bg-indigo-500' },
    { id: 13, name: 'Gotadi', description: 'Gotadi là trang web/ứng...', icon: Globe, color: 'bg-green-500' },
    { id: 14, name: 'Công việc', description: 'Quản lý công việc', icon: CheckSquare, color: 'bg-teal-500' }
  ],
  hr: [
    { id: 15, name: 'Bộ giải pháp Quản trị', description: 'Giải pháp quản trị nguồn...', icon: Building, color: 'bg-orange-500' },
    { id: 16, name: 'Tuyển dụng', description: 'Quản lý tuyển dụng', icon: Search, color: 'bg-blue-500' },
    { id: 17, name: 'Thông tin nhân sự', description: 'Hồ sơ nhân sự', icon: User, color: 'bg-green-500' },
    { id: 18, name: 'Nhân viên', description: 'Thủ tục của nhân viên', icon: Briefcase, color: 'bg-purple-500' },
    { id: 19, name: 'Mục tiêu', description: 'Quản lý mục tiêu', icon: Star, color: 'bg-red-500' }
  ],
  office: [
    { id: 20, name: 'Đánh giá', description: 'Đánh giá nhân sự', icon: Star, color: 'bg-yellow-500' },
    { id: 21, name: 'Chấm công', description: 'Quản lý chấm công', icon: Clock, color: 'bg-orange-500' },
    { id: 22, name: 'Tiền lương', description: 'Tính lương tự động', icon: DollarSign, color: 'bg-green-500' },
    { id: 23, name: 'BHXH', description: 'Kê khai BHXH', icon: Shield, color: 'bg-blue-500' },
    { id: 24, name: 'Academy', description: 'Kho tài nguyên tri thức', icon: GraduationCap, color: 'bg-indigo-500' },
    { id: 25, name: 'Quản lý tập đoàn', description: 'Quản lý kế toán tập đo...', icon: Building, color: 'bg-purple-500' },
    { id: 26, name: 'Điều hành', description: 'Quản lý, điều hành', icon: TrendingUp, color: 'bg-teal-500' }
  ],
  manufacturing: [
    { id: 27, name: 'Bộ giải pháp MISA', description: 'Kiến tạo văn hóa làm việc...', icon: Settings, color: 'bg-blue-500' },
    { id: 28, name: 'Ghi chép', description: '', icon: FileText, color: 'bg-yellow-500' },
    { id: 29, name: 'Văn thư', description: '', icon: FileText, color: 'bg-orange-500' },
    { id: 30, name: 'Tài sản', description: '', icon: Package, color: 'bg-green-500' }
  ],
  education: [
    { id: 31, name: 'Quy trình', description: 'Quản lý quy trình', icon: Repeat, color: 'bg-blue-500' },
    { id: 32, name: 'Mạng xã hội', description: '', icon: Globe, color: 'bg-purple-500' }
  ]
};

const AppGalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getAllApps = () => {
    return Object.values(apps).flat();
  };

  const getFilteredApps = () => {
    const allApps = activeCategory === 'all' ? getAllApps() : apps[activeCategory] || [];
    return allApps.filter((app: any) => 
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
                {featuredApps.map((app, index) => {
                  const LucideIcon = app.icon;
                  return (
                    <CarouselItem key={app.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                      <div
                        className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className={`w-14 h-14 bg-gradient-to-br ${app.color} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                            <LucideIcon size={32} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate w-full text-left">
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
                    </CarouselItem>
                  );
                })}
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
              {getFilteredApps().map((app: any, index: number) => {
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