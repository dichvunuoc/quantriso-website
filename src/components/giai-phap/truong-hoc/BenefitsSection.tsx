import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, Heart, Building } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Giáo viên",
      description: "Tiết kiệm thời gian, tăng tương tác",
      details: "Công cụ AI hỗ trợ tạo bài giảng, chấm điểm tự động, theo dõi tiến độ học tập dễ dàng.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/40",
      iconColor: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: Users,
      title: "Học sinh",
      description: "Học chủ động, thực hành nhiều",
      details: "Môi trường học tập tương tác, cá nhân hóa theo từng học sinh với AI hỗ trợ.",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 dark:bg-green-950/40",
      iconColor: "text-green-600 dark:text-green-400"
    },
    {
      icon: Heart,
      title: "Phụ huynh",
      description: "Theo sát tiến trình học",
      details: "Ứng dụng kết nối trực tiếp với trường, theo dõi tiến độ học tập của con em.",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950/40",
      iconColor: "text-purple-600 dark:text-purple-400"
    },
    {
      icon: Building,
      title: "Nhà trường",
      description: "Quản lý dữ liệu tập trung",
      details: "Hệ thống quản lý toàn diện, báo cáo thống kê chi tiết, nâng cao chất lượng giảng dạy.",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950/40",
      iconColor: "text-orange-600 dark:text-orange-400"
    }
  ];

  return (
    <section id="features" className="py-20 bg-background border-t border-slate-100 dark:border-slate-800/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Lợi ích cho{" "}
            <span className="text-[#1ca7ec] dark:text-[#ff9c3a]">tất cả các bên</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Giải pháp mang lại giá trị thiết thực cho mọi thành viên trong cộng đồng giáo dục
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <Card 
              key={benefit.title}
              className="group hover:shadow-[0_10px_30px_-10px_#233a5e33] dark:hover:shadow-[0_10px_30px_-10px_#020617] bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 transition-all duration-500 transform hover:scale-105 shadow-[0_4px_20px_-2px_#233a5e1a] dark:shadow-none animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto rounded-2xl ${benefit.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className={`w-8 h-8 ${benefit.iconColor}`} />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {benefit.title}
                </CardTitle>
                <p className="text-lg font-semibold text-slate-850 dark:text-slate-200">
                  {benefit.description}
                </p>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fade-in">
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">95%</div>
            <div className="text-sm text-muted-foreground">Giáo viên hài lòng</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-[#ff9c3a]">80%</div>
            <div className="text-sm text-muted-foreground">Tăng hiệu quả học tập</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-[#1ca7ec]">500+</div>
            <div className="text-sm text-muted-foreground">Trường áp dụng</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-[#23d160]">50K+</div>
            <div className="text-sm text-muted-foreground">Học sinh sử dụng</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;