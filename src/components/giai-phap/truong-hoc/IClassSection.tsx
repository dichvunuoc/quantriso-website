import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Layers, 
  FileText, 
  GraduationCap, 
  Home, 
  Shield, 
  PenTool,
  Bot,
  Users,
  Camera
} from "lucide-react";

const IClassSection = () => {
  const features = [
    {
      icon: Layers,
      title: "iClass Studio",
      description: "Công cụ tạo nội dung giảng dạy đa phương tiện chuyên nghiệp"
    },
    {
      icon: FileText,
      title: "Lesson Plan",
      description: "Lập kế hoạch bài dạy thông minh với AI hỗ trợ"
    },
    {
      icon: GraduationCap,
      title: "LMS",
      description: "Hệ thống quản lý học tập toàn diện và hiện đại"
    },
    {
      icon: Camera,
      title: "Smart Room",
      description: "Phòng học thông minh với camera AI điểm danh tự động"
    },
    {
      icon: Home,
      title: "iClass Parent",
      description: "Kết nối phụ huynh theo dõi tiến trình học tập con em"
    },
    {
      icon: Users,
      title: "iClass Student",
      description: "Ứng dụng học tập và làm bài tập dành cho học sinh"
    },
    {
      icon: Shield,
      title: "Kiểm soát truy cập internet",
      description: "Quản lý và bảo vệ học sinh khi sử dụng internet"
    },
    {
      icon: Bot,
      title: "AI tạo kế hoạch bài dạy",
      description: "Trí tuệ nhân tạo hỗ trợ tạo bài giảng và bài tập"
    },
    {
      icon: PenTool,
      title: "AI trợ giảng, gia sư",
      description: "Trợ lý AI thông minh cho giáo viên và phụ huynh"
    }
  ];

  return (
    <section id="iclass" className="py-20 bg-background border-t border-slate-100 dark:border-slate-800/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Right Column - Image (appears first on mobile) */}
          <div className="relative order-2 lg:order-1 animate-fade-in">
            <Card className="overflow-hidden transition-all duration-500 border-transparent">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={"/images/truong-hoc/iclass.jpg"}
                    alt="iClass Smart Classroom"
                    className="w-full h-auto object-cover"
                  />
                  
                  {/* Interactive features showcase */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/20 dark:border-slate-800/40 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <Camera className="w-4 h-4 text-[#1ca7ec] dark:text-[#ff9c3a]" />
                          <span className="text-sm font-medium text-slate-800 dark:text-slate-200">AI Điểm danh</span>
                        </div>
                      </div>
                      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/20 dark:border-slate-800/40 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <Bot className="w-4 h-4 text-[#ff9c3a]" />
                          <span className="text-sm font-medium text-[#ff9c3a]">AI Trợ giảng</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating elements */}
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-[#233a5e33] rounded-full backdrop-blur-sm animate-float" />
            <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-[#1ca7ec33] rounded-full backdrop-blur-sm animate-float" style={{ animationDelay: "2s" }} />
          </div>

          {/* Left Column - Content */}
          <div className="space-y-8 order-1 lg:order-2 animate-slide-in-right">
            <div className="space-y-4">
              <Badge variant="default" className="bg-[#233a5e] dark:bg-[#ff9c3a] text-white">
                Giải pháp đa môn học
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">
                iClass - Hệ thống{" "}
                <span className="text-[#1ca7ec] dark:text-[#ff9c3a]">lớp học thông minh tổng hợp</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Giải pháp toàn diện cho tất cả các môn học với AI và công nghệ hiện đại nhất.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="flex items-start space-x-3 p-4 bg-[#f3f6fa] dark:bg-slate-900/40 border border-[#e6eaf3] dark:border-slate-800/60 rounded-lg hover:shadow-[0_4px_20px_-2px_#233a5e1a] hover:bg-[#ffffff] dark:hover:bg-slate-900/80 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#233a5e1a] dark:bg-sky-500/10 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-[#233a5e] dark:text-[#ff9c3a]" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="/brochures/iClass.pptx"
                download
                className="inline-block w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#ff9c3a] text-[#fafafa] hover:bg-[#ffb15c]"
                  asChild
                >
                  <span>Tải brochure iClass</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IClassSection;