
const features = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'Công nghệ AI tiên tiến',
    description: 'Ứng dụng trí tuệ nhân tạo để tối ưu hóa quy trình làm việc, dự đoán xu hướng và nâng cao hiệu suất doanh nghiệp một cách thông minh.',
    highlight: 'AI-Powered'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'Bảo mật tuyệt đối',
    description: 'Hệ thống bảo mật đa lớp với mã hóa end-to-end, đảm bảo an toàn tuyệt đối cho dữ liệu doanh nghiệp và tuân thủ các tiêu chuẩn quốc tế.',
    highlight: 'Enterprise Security'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'Tích hợp dễ dàng',
    description: 'API mở và hỗ trợ đa nền tảng, dễ dàng tích hợp với các hệ thống ERP, CRM hiện có mà không gián đoạn hoạt động kinh doanh.',
    highlight: 'Seamless Integration'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'Hỗ trợ 24/7',
    description: 'Đội ngũ chuyên gia tận tâm với kinh nghiệm sâu rộng, sẵn sàng hỗ trợ bạn mọi lúc, mọi nơi thông qua nhiều kênh liên lạc khác nhau.',
    highlight: '24/7 Support'
  }
];

const FeaturesGrid = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            🚀 Tính năng vượt trội
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Tại sao chọn Quản trị số?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Những tính năng độc đáo giúp doanh nghiệp của bạn dẫn đầu trong cuộc cách mạng chuyển đổi số
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div 
              key={feature.id}
              className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-500"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Highlight Badge */}
              <div className="absolute -top-3 left-8">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-lg">
                  {feature.highlight}
                </span>
              </div>

              <div className="flex gap-6">
                {/* Image */}
                <div className="flex-shrink-0">
                  <div className="size-40 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img 
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <button className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 group/btn">
                    Tìm hiểu thêm
                    <svg className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              <div className="absolute bottom-4 right-6 w-8 h-8 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
