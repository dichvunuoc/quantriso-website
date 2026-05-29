import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  MessageSquare, 
  PenTool, 
  Share2, 
  Mic, 
  BarChart3,
  Brain,
  Trophy
} from "lucide-react";

const ILabSection = () => {
  const features = [
    {
      icon: Share2,
      title: "Đồng bộ nội dung giảng dạy",
      description: "Chia sẻ bài giảng đến tất cả thiết bị học sinh một cách đồng bộ"
    },
    {
      icon: MessageSquare,
      title: "Giao tiếp GV–HS 2 chiều",
      description: "Tương tác trực tiếp giữa giáo viên và học sinh trong thời gian thực"
    },
    {
      icon: PenTool,
      title: "Bảng trắng đa trang, tương tác",
      description: "Bảng viết tương tác với nhiều trang, hỗ trợ vẽ và ghi chú"
    },
    {
      icon: Users,
      title: "Chia nhóm tự động/thủ công",
      description: "Tổ chức lớp học thành các nhóm học tập hiệu quả"
    },
    {
      icon: Mic,
      title: "Chia sẻ audio/video điều khiển từ xa",
      description: "Quản lý âm thanh và hình ảnh của từng học sinh"
    },
    {
      icon: BarChart3,
      title: "Ghi lại buổi học, dashboard theo dõi real-time",
      description: "Theo dõi tiến trình học tập và lưu trữ bài giảng"
    },
    {
      icon: Brain,
      title: "AI chấm điểm, nhận diện phát âm",
      description: "Trí tuệ nhân tạo hỗ trợ đánh giá và cải thiện phát âm"
    },
    {
      icon: Trophy,
      title: "Xếp hạng, thưởng điểm",
      description: "Hệ thống động viên học tập với điểm thưởng và bảng xếp hạng"
    }
  ];

  return (
    <section id="ilab" className="py-20 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <Badge variant="default" className="bg-[#1ca7ec] text-[#fafafa]">
                Giải pháp ngoại ngữ
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">
                  iLab - Phòng thí nghiệm{" "}
                  <span className="text-[#1ca7ec] dark:text-[#ff9c3a]">ngoại ngữ thông minh</span>
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Hệ thống học ngoại ngữ hiện đại với công nghệ AI, tạo môi trường học tập tương tác và hiệu quả cao.
                </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="flex items-start space-x-3 p-4 bg-white dark:bg-slate-900/40 border border-[#e6eaf3] dark:border-slate-800/60 rounded-lg hover:shadow-[0_4px_20px_-2px_#233a5e1a] hover:bg-slate-50 dark:hover:bg-slate-900/80 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#1ca7ec1a] rounded-lg flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-[#1ca7ec]" />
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
                href="/brochures/iLab.pptx"
                download
                className="inline-block w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto bg-[#1ca7ec] text-[#fafafa] hover:bg-[#23d160]">
                  Tải brochure iLab
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative animate-slide-in-right">
            <Card className="overflow-hidden shadow-[0_10px_30px_-10px_#233a5e33] dark:shadow-none bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 transition-all duration-500">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={"/images/truong-hoc/ilab.png"}
                    alt="iLab Software Interface"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.2),transparent)]" />
                  
                  {/* Overlay badges */}
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-slate-900 dark:text-slate-100 border border-white/20 dark:border-slate-800/40">
                      iLab Dashboard
                    </Badge>
                  </div>
                  
                  {/* Feature highlights */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded p-2 text-center border border-white/20 dark:border-slate-800/40">
                        <div className="text-2xl font-bold text-[#233a5e] dark:text-[#ff9c3a]">AI</div>
                        <div className="text-xs text-muted-foreground">Chấm điểm</div>
                      </div>
                      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded p-2 text-center border border-white/20 dark:border-slate-800/40">
                        <div className="text-2xl font-bold text-[#1ca7ec]">2-Way</div>
                        <div className="text-xs text-muted-foreground">Tương tác</div>
                      </div>
                      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded p-2 text-center border border-white/20 dark:border-slate-800/40">
                        <div className="text-2xl font-bold text-[#23d160]">Real-time</div>
                        <div className="text-xs text-muted-foreground">Theo dõi</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#1ca7ec33] rounded-full backdrop-blur-sm animate-float" />
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#ff9c3a33] rounded-full backdrop-blur-sm animate-float" style={{ animationDelay: "3s" }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ILabSection;