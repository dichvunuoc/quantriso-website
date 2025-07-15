import { CheckCircle, Users, Lightbulb, Headphones } from 'lucide-react';

const WhyChooseSection = () => {
  const reasons = [
    {
      icon: Users,
      title: "Giải pháp chuyên biệt cho giáo dục",
      description: "Education ERP được xây dựng riêng cho ngành giáo dục, cập nhật theo quy định mới nhất."
    },
    {
      icon: CheckCircle,
      title: "Triển khai nhanh, giao diện thân thiện",
      description: "Dễ sử dụng cho mọi đối tượng, triển khai nhanh chóng, hỗ trợ đào tạo tận nơi."
    },
    {
      icon: Lightbulb,
      title: "Kết nối dữ liệu liên thông",
      description: "Hỗ trợ kết nối, đồng bộ dữ liệu với các hệ thống quản lý khác của nhà trường."
    },
    {
      icon: Headphones,
      title: "Bảo mật cao, hỗ trợ 24/7",
      description: "Cam kết bảo mật dữ liệu, hỗ trợ kỹ thuật liên tục, nâng cấp phần mềm định kỳ."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            VÌ SAO CHỌN <span className="text-blue-600">QUẢN TRỊ SỐ</span> CHO CHO NGÀNH GIÁO DỤC?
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
