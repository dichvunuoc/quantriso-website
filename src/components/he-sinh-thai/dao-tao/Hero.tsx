
import { ArrowRight, Play, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <div className="inline-flex items-center px-4 py-2 bg-blue-800/50 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <Award className="w-4 h-4 mr-2" />
              Chất lượng giáo dục hàng đầu
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Học viện 
              <span className="text-blue-300"> Quản trị số</span>
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Đào tạo chuyên nghiệp về quản lý doanh nghiệp, kỹ năng mềm và công nghệ quản trị số. 
              Phát triển năng lực lãnh đạo và quản lý hiện đại cho thời đại 4.0.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-4">
                Tìm hiểu thêm
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-blue-900 text-lg px-8 py-4"
              >
                <Play className="mr-2 w-5 h-5" />
                Xem video
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-300">3000+</div>
                <div className="text-sm text-blue-200">Học viên</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-300">150+</div>
                <div className="text-sm text-blue-200">Chuyên gia</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-300">98%</div>
                <div className="text-sm text-blue-200">Thăng tiến</div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-2xl">
              <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                <Image 
                  width={1200}
                  height={800}
                  src="https://images.unsplash.com/photo-1626105985445-6430a31f6f96?auto=format&fit=crop&w=600&q=80"
                  alt="Business meeting with laptops"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
