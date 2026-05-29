
import { Users, TrendingUp, Target, BookOpen } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Users className="w-12 h-12 text-blue-600 dark:text-blue-400" />,
      title: "Phát triển Lãnh đạo",
      description: "Chương trình đào tạo lãnh đạo dựa trên phương pháp FranklinCovey được công nhận toàn cầu"
    },
    {
      icon: <Target className="w-12 h-12 text-blue-600 dark:text-blue-400" />,
      title: "Balanced Scorecard",
      description: "Triển khai hệ thống đo lường hiệu quả hoạt động doanh nghiệp với BSV"
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-blue-600 dark:text-blue-400" />,
      title: "Đánh giá Nhân tài",
      description: "Dịch vụ đánh giá và phát triển nhân tài với công cụ Hogan Assessments"
    },
    {
      icon: <BookOpen className="w-12 h-12 text-blue-600 dark:text-blue-400" />,
      title: "Quản trị Nhân sự",
      description: "Giải pháp quản lý nguồn nhân lực theo chuẩn SHRM quốc tế"
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50 dark:bg-slate-900/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            Dịch vụ tư vấn
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400 max-w-3xl mx-auto">
            Chúng tôi cung cấp các giải pháp tư vấn quản lý toàn diện với sự hỗ trợ từ các đối tác toàn cầu hàng đầu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white dark:bg-slate-900/40 dark:border dark:border-slate-800/60 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-3 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-slate-400 text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
