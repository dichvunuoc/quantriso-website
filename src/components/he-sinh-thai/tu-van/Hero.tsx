
const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white pb-20 pt-[140px]">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Giải pháp tư vấn quản lý
          <br />
          cho doanh nghiệp Việt Nam
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          QTS Consulting - Đơn vị thành viên của Quantriso, kết hợp tinh hoa quản trị thế giới 
          với sự am hiểu sâu sắc về môi trường kinh doanh Việt Nam
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-slate-100 transition-colors">
            Tìm hiểu dịch vụ
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition-colors">
            Liên hệ tư vấn
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
