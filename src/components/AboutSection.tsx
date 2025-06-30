
const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Column */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                💡 Về Quản trị số
              </div>
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                Đồng hành cùng doanh nghiệp Việt trong hành trình 
                <span className="text-blue-600"> chuyển đổi số</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Với hơn 10 năm kinh nghiệm trong lĩnh vực công nghệ và quản trị doanh nghiệp, 
                chúng tôi hiểu rõ những thách thức mà các doanh nghiệp Việt Nam phải đối mặt 
                trong quá trình hiện đại hóa.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
                <div className="text-2xl font-bold text-blue-600">10+</div>
                <div className="text-sm text-gray-600">Năm kinh nghiệm</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl">
                <div className="text-2xl font-bold text-green-600">1000+</div>
                <div className="text-sm text-gray-600">Doanh nghiệp tin tưởng</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Hỗ trợ không ngừng</div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Quản trị số được xây dựng với tầm nhìn trở thành nền tảng quản trị doanh nghiệp 
                hàng đầu, giúp các doanh nghiệp tối ưu hóa quy trình, nâng cao hiệu quả và 
                phát triển bền vững trong thời đại công nghệ 4.0.
              </p>
              
              {/* Features list */}
              <div className="space-y-3">
                {[
                  'Giải pháp được thiết kế riêng cho thị trường Việt Nam',
                  'Tích hợp AI và công nghệ tiên tiến nhất',
                  'Hỗ trợ đa ngôn ngữ và đa múi giờ',
                  'Tuân thủ các quy định pháp lý trong nước'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative">
            <div className="relative">
              {/* Main image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Về Quản trị số"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-3xl mb-2">🏆</div>
                  <div className="text-sm font-semibold text-gray-900">Top 10</div>
                  <div className="text-xs text-gray-600">SaaS Việt Nam</div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-3xl mb-2">⭐</div>
                  <div className="text-sm font-semibold text-gray-900">4.9/5</div>
                  <div className="text-xs text-gray-600">Đánh giá khách hàng</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
