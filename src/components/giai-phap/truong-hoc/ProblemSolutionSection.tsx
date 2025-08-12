import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, XCircle } from "lucide-react";

const ProblemSolutionSection = () => {
  const comparisons = [
    {
      traditional: "Giảng dạy một chiều, ít tương tác",
      smart: "Tương tác hai chiều, học sinh chủ động"
    },
    {
      traditional: "Sử dụng bảng phấn truyền thống",
      smart: "Bảng trắng tương tác đa chức năng"
    },
    {
      traditional: "Khó theo dõi tiến độ học tập",
      smart: "Theo dõi real-time với AI"
    },
    {
      traditional: "Nội dung giảng dạy hạn chế",
      smart: "Thư viện nội dung số phong phú"
    },
    {
      traditional: "Đánh giá thủ công, chậm",
      smart: "AI chấm điểm tự động, nhanh chóng"
    },
    {
      traditional: "Liên lạc cha mẹ khó khăn",
      smart: "Kết nối phụ huynh qua app"
    }
  ];

  return (
  <section className="py-20 bg-[#ffffff]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-[#233a5e] mb-4">
            Từ lớp học truyền thống đến{" "}
            <span className="text-[#233a5e]">lớp học thông minh</span>
          </h2>
          <p className="text-xl text-[#7a8599] max-w-3xl mx-auto">
            Chúng tôi thay đổi cách giảng dạy và học tập với công nghệ tiên tiến
          </p>
        </div>

        {/* Before/After Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Traditional Classroom */}
          <div className="relative group animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_4px_20px_-2px_#233a5e1a] hover:shadow-[0_10px_30px_-10px_#233a5e33] transition-all duration-500">
              <img 
                src="/images/truong-hoc/traditional-classroom.jpg"
                alt="Traditional Classroom"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.6),transparent)]" />
              <div className="absolute bottom-4 left-4">
                <Badge variant="destructive" className="mb-2">
                  Trước
                </Badge>
                <h3 className="text-white text-xl font-semibold">
                  Lớp học truyền thống
                </h3>
                <p className="text-white/80 text-sm">
                  Phương pháp giảng dạy cũ, ít tương tác
                </p>
              </div>
            </div>
          </div>

          {/* Smart Classroom */}
          <div className="relative group animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_4px_20px_-2px_#233a5e1a] hover:shadow-[0_10px_30px_-10px_#233a5e33] transition-all duration-500">
              <img 
                src="/images/truong-hoc/smart-classroom.jpg"
                alt="Smart Classroom"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.6),transparent)]" />
              <div className="absolute bottom-4 left-4">
                <Badge variant="default" className="mb-2 bg-success text-success-foreground">
                  Sau
                </Badge>
                <h3 className="text-white text-xl font-semibold">
                  Lớp học thông minh
                </h3>
                <p className="text-white/80 text-sm">
                  Công nghệ hiện đại, tương tác cao
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
  <Card className="shadow-[0_4px_20px_-2px_#233a5e1a] border-transparent">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Traditional Column */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-6">
                  <XCircle className="w-6 h-6 text-destructive" />
                  <h4 className="text-xl font-semibold text-foreground">
                    Trước đây
                  </h4>
                </div>
                {comparisons.map((item, index) => (
                  <div 
                    key={index} 
                    className="p-4 bg-[#ff4d4f0d] border border-[#ff4d4f33] rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <p className="text-sm text-[#233a5e]">{item.traditional}</p>
                  </div>
                ))}
              </div>

              {/* Arrow Column */}
              <div className="hidden md:flex flex-col items-center justify-center">
                <ArrowRight className="w-8 h-8 text-[#233a5e] animate-float" />
                <span className="text-sm text-[#7a8599] mt-2 font-medium">
                  Chuyển đổi
                </span>
              </div>

              {/* Smart Column */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-6">
                  <CheckCircle className="w-6 h-6 text-success" />
                  <h4 className="text-xl font-semibold text-foreground">
                    Hiện tại
                  </h4>
                </div>
                {comparisons.map((item, index) => (
                  <div 
                    key={index} 
                    className="p-4 bg-[#23d1600d] border border-[#23d16033] rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                  >
                    <p className="text-sm text-[#233a5e]">{item.smart}</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Solution Highlight */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="inline-flex items-center space-x-4 p-6 bg-[linear-gradient(180deg,#ffffff,#e6f3ff)] rounded-2xl border border-[#233a5e33]">
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <h5 className="font-semibold text-[#233a5e] text-lg mb-2">iLab</h5>
                <p className="text-sm text-[#7a8599]">Giải pháp ngoại ngữ</p>
              </div>
              <div className="w-px h-12 bg-[#e6eaf3]" />
              <div className="text-center">
                <h5 className="font-semibold text-[#233a5e] text-lg mb-2">iClass</h5>
                <p className="text-sm text-[#7a8599]">Giải pháp đa môn</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;