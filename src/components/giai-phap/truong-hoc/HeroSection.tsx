import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, BookOpen, Brain } from "lucide-react";

const HeroSection = () => {
  const highlights = [
    { icon: Monitor, label: "Phần cứng" },
    { icon: Smartphone, label: "Phần mềm" },
    { icon: BookOpen, label: "Nội dung số" },
    { icon: Brain, label: "AI Giáo dục" },
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-16 bg-[linear-gradient(135deg,#233a5e_0%,#1ca7ec_100%)] overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(/images/truong-hoc/hero-classroom.png)` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#233a5e33,#1ca7ec33)]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#fafafa] leading-tight">
                Chuyển đổi số toàn diện cho{" "}
                <span className="text-[#ff9c3a]">trường học thông minh</span>
              </h1>
              
              <p className="text-xl text-[#fafafa] leading-relaxed">
                Tích hợp Phần cứng – Phần mềm – Nội dung số – AI Giáo dục
              </p>
            </div>

            {/* Icon Highlights */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {highlights.map((item, index) => (
                <div 
                  key={item.label}
                  className="flex flex-col items-center space-y-2 p-4 bg-[#fafafa33] backdrop-blur-sm rounded-lg border border-[#fafafa33] hover:bg-[#fafafa66] transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <item.icon className="w-8 h-8 text-[#ff9c3a]" />
                  <span className="text-sm font-medium text-[#fafafa] text-center">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 py-4 bg-[#ff9c3a] text-[#fafafa] hover:bg-[#ffb15c]">
                Xem demo
              </Button>
              <Button size="lg" className="text-lg px-8 py-4 bg-[#fafafa33] text-[#fafafa] border border-[#ff9c3a] hover:bg-[#ffb15c] hover:text-[#233a5e]">
                Tư vấn ngay
              </Button>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative animate-slide-in-right">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_10px_30px_-10px_#233a5e33] hover:shadow-[0_0_40px_#33548c4d] transition-all duration-500">
              <img 
                src="/images/truong-hoc/hero-classroom.png"
                alt="Smart Classroom Technology"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,#233a5e33,transparent)]" />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#ff9c3a33] rounded-full backdrop-blur-sm animate-float" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#1ca7ec33] rounded-full backdrop-blur-sm animate-float" style={{ animationDelay: "2s" }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;