import { AlertTriangle, Settings, TrendingUp } from 'lucide-react';

const ChallengesSection = () => {
  const challenges = [
    {
      icon: TrendingUp,
      title: "Khó mở rộng quy mô",
      description: "Hệ thống cũ kỹ khiến doanh nghiệp khó đáp ứng nhu cầu tăng trưởng, dữ liệu phân tán, hiệu suất vận hành bị giới hạn."
    },
    {
      icon: Settings,
      title: "Tích hợp phức tạp",
      description: "Các phần mềm rời rạc tạo ra các silo dữ liệu, quy trình rời rạc, khó có cái nhìn tổng thể và tối ưu vận hành."
    },
    {
      icon: AlertTriangle,
      title: "Tuân thủ & Chất lượng",
      description: "Đáp ứng quy định pháp lý và duy trì chất lượng là thách thức lớn khi quy trình còn thủ công, thiếu tự động hóa."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            THÁCH THỨC NGÀNH<br />
            <span className="text-blue-600">SẢN XUẤT</span>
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
