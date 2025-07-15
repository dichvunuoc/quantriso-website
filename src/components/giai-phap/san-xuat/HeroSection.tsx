import { ArrowRight, Play } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden pt-[60px]">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                GIẢI PHÁP ERP CHO
                <span className="text-blue-300"> NGÀNH SẢN XUẤT</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed max-w-lg">
                Quản trị số giúp doanh nghiệp chuyển đổi từ hệ thống cũ sang ERP hiện đại, tối ưu hóa quy trình sản xuất và quản lý toàn diện. Đội ngũ chuyên gia ERP luôn sẵn sàng đồng hành cùng bạn.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                Bắt đầu ngay
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border border-white/30 hover:bg-white/10 px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <Play className="h-5 w-5" />
                Xem demo
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="aspect-video bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Play className="h-16 w-16 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
