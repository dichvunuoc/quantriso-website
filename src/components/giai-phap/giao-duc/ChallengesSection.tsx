import { AlertTriangle, Settings, TrendingUp } from 'lucide-react';

const ChallengesSection = () => {
  const challenges = [
    {
      icon: TrendingUp,
      title: "Quản lý thủ công, thiếu đồng bộ",
      description: "Hồ sơ học sinh, giáo viên, điểm số, học phí quản lý rời rạc, dễ nhầm lẫn, khó tổng hợp."
    },
    {
      icon: Settings,
      title: "Thiếu kết nối thông tin",
      description: "Nhà trường, giáo viên, học sinh, phụ huynh thiếu kênh trao đổi hiệu quả, thông tin không xuyên suốt."
    },
    {
      icon: AlertTriangle,
      title: "Báo cáo, phân tích hạn chế",
      description: "Thiếu công cụ tổng hợp, phân tích dữ liệu phục vụ quản trị, ra quyết định và cải tiến chất lượng giáo dục."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            THÁCH THỨC NGÀNH<br />
            <span className="text-blue-600">GIÁO DỤC</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {challenges.map((challenge, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <challenge.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{challenge.title}</h3>
              <p className="text-gray-600 leading-relaxed">{challenge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengesSection;
