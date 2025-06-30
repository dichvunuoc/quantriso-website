const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100vh] lg:min-h-[calc(80vh+100px)] overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/images/hero.mp4"
        poster="/images/hero.png"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white/60 to-indigo-50/60 z-0" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 min-h-[100vh] lg:min-h-[calc(80vh+100px)] flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Text Column */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Nền tảng quản trị
                <span className="text-blue-600 lg:block"> doanh nghiệp số</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Tối ưu hóa quy trình quản lý với hệ sinh thái ứng dụng tích hợp hoàn chỉnh. 
                Giải pháp SaaS hiện đại cho doanh nghiệp thông minh.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 text-white cursor-pointer px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Bắt đầu ngay
              </button>
              <button className="bg-transparent border-2 cursor-pointer border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300">
                Yêu cầu demo
              </button>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-500 pt-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Bảo mật dữ liệu
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Tích hợp nhanh chóng
              </div>
            </div>
          </div>
          
          {/* Image Column */}
          <div className="relative hidden sm:block">
            <div className="relative rounded-2xl shadow-2xl">
              <img 
                src="/images/business.jpg"
                alt="Quản trị số Platform"
                className="rounded-xl w-full h-auto"
              />
              {/* Floating elements for modern look */}
              <div className="absolute -top-8 -right-8 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-sm">khách hàng</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
