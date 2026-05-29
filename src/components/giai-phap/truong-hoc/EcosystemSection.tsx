import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, BookOpen, Brain } from "lucide-react";

const EcosystemSection = () => {
  const ecosystemItems = [
    {
      icon: Monitor,
      title: "Phần cứng",
      description: "Bảng tương tác thông minh, camera AI, thiết bị học tập hiện đại cho lớp học số hóa hoàn toàn.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/40",
      iconColor: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: Smartphone,
      title: "Phần mềm",
      description: "Ứng dụng quản lý lớp học, LMS thông minh, giao diện trực quan dễ sử dụng cho giáo viên và học sinh.",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 dark:bg-green-950/40",
      iconColor: "text-green-600 dark:text-green-400"
    },
    {
      icon: BookOpen,
      title: "Nội dung số",
      description: "Thư viện bài giảng phong phú, tài liệu số chất lượng cao, nội dung tương tác đa phương tiện.",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950/40",
      iconColor: "text-purple-600 dark:text-purple-400"
    },
    {
      icon: Brain,
      title: "AI Giáo dục",
      description: "Trí tuệ nhân tạo hỗ trợ giảng dạy, chấm điểm tự động, phân tích học tập cá nhân hóa.",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950/40",
      iconColor: "text-orange-600 dark:text-orange-400"
    }
  ];

  return (
    <section className="py-20 bg-background bg-gradient-to-b from-white to-blue-50 dark:from-slate-950 dark:to-slate-900/30 border-t border-slate-100 dark:border-slate-800/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Hệ sinh thái{" "}
            <span className="text-[#1ca7ec] dark:text-[#ff9c3a]">sản phẩm toàn diện</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Giải pháp 4 trong 1 tích hợp hoàn hảo cho trường học hiện đại
          </p>
        </div>

        {/* Ecosystem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ecosystemItems.map((item, index) => (
            <Card 
              key={item.title}
              className="group hover:shadow-[0_10px_30px_-10px_#233a5e33] dark:hover:shadow-[0_10px_30px_-10px_#020617] bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 transition-all duration-500 transform hover:scale-105 shadow-[0_4px_20px_-2px_#233a5e1a] dark:shadow-none animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto rounded-2xl ${item.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`w-8 h-8 ${item.iconColor}`} />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-[#1ca7ec] dark:group-hover:bg-[#ff9c3a] group-hover:text-white transition-all duration-300 border border-slate-200 dark:border-slate-800"
                >
                  Xem chi tiết
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Integration Highlight */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="max-w-4xl mx-auto p-8 bg-gradient-to-br from-[#233a5e] to-[#33548c] dark:from-slate-900 dark:to-slate-950 rounded-2xl text-[#fafafa] shadow-[0_0_40px_#33548c4d] dark:shadow-none border border-transparent dark:border-slate-800">
            <h3 className="text-2xl font-bold mb-4">
              Tích hợp liền mạch, hiệu quả tối đa
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Tất cả các thành phần hoạt động đồng bộ, tạo nên một hệ sinh thái giáo dục hoàn chỉnh và hiện đại.
            </p>
            <Button variant="secondary" size="lg" className="font-semibold bg-[#ff9c3a] text-[#fafafa] hover:bg-[#ffb15c]">
              Khám phá toàn bộ hệ sinh thái
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;