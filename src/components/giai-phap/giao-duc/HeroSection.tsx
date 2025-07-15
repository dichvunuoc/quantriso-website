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
                <span className="text-blue-300"> NGÀNH GIÁO DỤC</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed max-w-lg">
                Quản trị số giáo dục (Education ERP) giúp số hóa toàn diện quản lý trường học: đào tạo, học sinh, giáo viên, tài chính, thiết bị và kết nối phụ huynh. Đội ngũ chuyên gia ERP giáo dục luôn đồng hành cùng nhà trường.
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
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
