import { Clock, Users, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const Programs = () => {
  const programs = [
    {
      title: "Quản lý Doanh nghiệp số",
      duration: "6 tháng",
      students: "800",
      level: "Chứng chỉ",
      description: "Đào tạo toàn diện về quản lý doanh nghiệp và chuyển đổi số",
      highlights: ["Quản lý chiến lược", "Công nghệ trong quản lý", "Phân tích dữ liệu"],
      color: "from-blue-500 to-blue-600",
      image: "https://images.unsplash.com/photo-1707157281599-d155d1da5b4c?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Kỹ năng Lãnh đạo hiện đại",
      duration: "4 tháng",
      students: "500",
      level: "Nâng cao",
      description: "Phát triển kỹ năng lãnh đạo và quản lý nhóm trong môi trường số",
      highlights: ["Leadership 4.0", "Team management", "Communication skills"],
      color: "from-indigo-500 to-indigo-600",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Kỹ năng mềm cho Quản lý",
      duration: "3 tháng",
      students: "600",
      level: "Cơ bản",
      description: "Phát triển kỹ năng mềm cần thiết cho nhà quản lý hiện đại",
      highlights: ["Giao tiếp hiệu quả", "Tư duy sáng tạo", "Quản lý thời gian"],
      color: "from-purple-500 to-purple-600",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section id="programs" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Chương trình đào tạo
          </h2>
          <p className="text-xl text-gray-600 dark:text-slate-400 max-w-3xl mx-auto">
            Đa dạng các chương trình đào tạo từ cơ bản đến nâng cao, phát triển toàn diện 
            kỹ năng quản lý và lãnh đạo cho thời đại số.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => (
            <div key={index} className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <Image
                width={1200}
                height={800}
                src={program.image} 
                alt={program.title}
                className="w-full h-48 object-cover"
              />
              <div className={`bg-gradient-to-r ${program.color} p-6 text-white`}>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {program.level}
                  </span>
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                <p className="text-white/90">{program.description}</p>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center text-gray-600 dark:text-slate-400">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="text-sm">{program.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-slate-400">
                    <Users className="w-4 h-4 mr-2" />
                    <span className="text-sm">{program.students} HV</span>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  {program.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3"></div>
                      <span className="text-gray-700 dark:text-slate-300 text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
                
                <Button className="w-full bg-gray-900 dark:bg-slate-100 hover:bg-gray-800 dark:hover:bg-white text-white dark:text-slate-900">
                  Tìm hiểu thêm
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900/40 dark:to-slate-900/20 dark:border dark:border-slate-800/60 rounded-2xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">
              Hỗ trợ tài chính & Học bổng
            </h3>
            <p className="text-gray-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
              Quản trị số cung cấp nhiều chương trình học bổng và hỗ trợ tài chính 
              để giúp học viên có cơ hội tiếp cận các khóa đào tạo chất lượng cao.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">70%</div>
                <div className="text-gray-700 dark:text-slate-300">Học bổng toàn phần</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">50%</div>
                <div className="text-gray-700 dark:text-slate-300">Học bổng bán phần</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">0%</div>
                <div className="text-gray-700 dark:text-slate-300">Lãi suất vay học</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
