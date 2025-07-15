import { CheckCircle, Users, Lightbulb, Headphones } from 'lucide-react';

const WhyChooseSection = () => {
  const reasons = [
    {
      icon: Users,
      title: "Giải pháp chuyên biệt cho sản xuất",
      description: "Quản trị số tập trung vào ERP ngành sản xuất với kinh nghiệm thực tiễn và phương pháp triển khai tối ưu."
    },
    {
      icon: CheckCircle,
      title: "Tùy chỉnh linh hoạt, hiệu quả vượt trội",
      description: "Giải pháp được thiết kế theo nhu cầu doanh nghiệp, đảm bảo tối ưu chi phí và hiệu quả vận hành."
    },
    {
      icon: Lightbulb,
      title: "Hiểu sâu ngành sản xuất Việt Nam",
      description: "Đội ngũ chuyên gia nhiều năm kinh nghiệm, am hiểu đặc thù và thách thức của doanh nghiệp sản xuất."
    },
    {
      icon: Headphones,
      title: "Hỗ trợ tận nơi, đồng hành dài hạn",
      description: "Quản trị số cam kết hỗ trợ xuyên suốt quá trình chuyển đổi số và phát triển bền vững."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            VÌ SAO CHỌN <span className="text-blue-600">QUẢN TRỊ SỐ</span> CHO ERP NGÀNH SẢN XUẤT?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nâng cao năng lực cạnh tranh và phát triển bền vững với giải pháp ERP toàn diện từ Quản trị số.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <reason.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{reason.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
