
import { Target, Eye, Award, Users } from "lucide-react";
import Image from "next/image";

export const About = () => {
  const features = [
    {
      icon: Target,
      title: "Sứ mệnh",
      description: "Đào tạo và phát triển năng lực quản lý, lãnh đạo và kỹ năng số cho các nhà quản lý và doanh nghiệp thời đại 4.0."
    },
    {
      icon: Eye,
      title: "Tầm nhìn",
      description: "Trở thành học viện hàng đầu về đào tạo quản trị số và phát triển kỹ năng lãnh đạo hiện đại tại Việt Nam."
    },
    {
      icon: Award,
      title: "Chất lượng",
      description: "Cam kết cung cấp chương trình đào tạo chất lượng cao kết hợp lý thuyết và thực hành thực tế."
    },
    {
      icon: Users,
      title: "Cộng đồng",
      description: "Xây dựng cộng đồng học tập và chia sẻ kinh nghiệm giữa các nhà quản lý và doanh nghiệp."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-slate-900/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Về Quản trị số
          </h2>
          <p className="text-xl text-gray-600 dark:text-slate-400 max-w-3xl mx-auto">
            Với hơn 15 năm kinh nghiệm trong lĩnh vực đào tạo quản lý và công nghệ, Quản trị số 
            đã khẳng định vị thế là học viện uy tín hàng đầu về đào tạo kỹ năng quản trị hiện đại.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">
              Điểm nổi bật của Quản trị số
            </h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Chương trình đào tạo thực tiễn</h4>
                  <p className="text-gray-600 dark:text-slate-400">Kết hợp lý thuyết và case study thực tế từ doanh nghiệp</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Đội ngũ chuyên gia hàng đầu</h4>
                  <p className="text-gray-600 dark:text-slate-400">Giảng viên là các CEO, chuyên gia quản lý và công nghệ</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">Công nghệ học tập hiện đại</h4>
                  <p className="text-gray-600 dark:text-slate-400">Nền tảng học tập số và công cụ quản trị tiên tiến</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 rounded-2xl shadow-xl overflow-hidden">
            <Image
              width={1200}
              height={800}
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80"
              alt="Professional team working"
              className="w-full h-48 object-cover"
            />
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Thành tích nổi bật</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-blue-200">Năm kinh nghiệm</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">30+</div>
                  <div className="text-blue-200">Giải thưởng</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">5K+</div>
                  <div className="text-blue-200">Cựu học viên</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">96%</div>
                  <div className="text-blue-200">Hài lòng</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/40 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
