import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export const IoTHero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 relative overflow-hidden pt-[60px]">
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-white/5 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)] bg-[size:60px_60px]"></div>
      </div>
      
      <div className="container mx-auto px-4 pt-20 pb-12 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Nền tảng kết nối
            <span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
              Tất cả thiết bị IoT
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Quản trị số - Giải pháp toàn diện cho việc kết nối, giám sát và quản lý tất cả các thiết bị IoT của bạn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Bắt đầu ngay
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold rounded-full backdrop-blur-sm">
              <Play className="mr-2 h-5 w-5" />
              Xem demo
            </Button>
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white text-xl font-semibold">Dashboard IoT</h3>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white">1,234</div>
                  <div className="text-blue-200">Thiết bị kết nối</div>
                </div>
                <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white">98.5%</div>
                  <div className="text-blue-200">Thời gian hoạt động</div>
                </div>
                <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white">45.2GB</div>
                  <div className="text-blue-200">Dữ liệu xử lý</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({length: 8}).map((_, i) => (
                <div key={i} className="bg-white/10 rounded-lg p-4 backdrop-blur-sm border border-white/10">
                  <div className="w-8 h-8 bg-blue-400 rounded-full mb-2"></div>
                  <div className="h-2 bg-white/20 rounded mb-2"></div>
                  <div className="h-2 bg-white/10 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};