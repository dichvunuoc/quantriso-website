import { Shield, Zap, Users, BarChart3, Cog, Globe } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Quản lý hồ sơ học sinh, giáo viên, lớp học",
      description: "Số hóa toàn bộ hồ sơ, thông tin cá nhân, kết quả học tập, rèn luyện, phân lớp, chuyển lớp dễ dàng."
    },
    {
      icon: Zap,
      title: "Quản lý điểm số, học bạ, kết quả học tập",
      description: "Tự động tổng hợp điểm, học bạ, xuất báo cáo, phân tích tiến bộ học sinh."
    },
    {
      icon: Users,
      title: "Kết nối phụ huynh, gửi thông báo tự động",
      description: "Phụ huynh nhận thông báo, trao đổi với giáo viên, theo dõi kết quả học tập của con mọi lúc mọi nơi."
    },
    {
      icon: BarChart3,
      title: "Quản lý tài sản, thiết bị, phòng học",
      description: "Theo dõi, kiểm kê, bảo trì tài sản, thiết bị, phòng học, thư viện."
    },
    {
      icon: Cog,
      title: "Quản lý học phí, tài chính minh bạch",
      description: "Tự động hóa thu chi, quản lý học phí, báo cáo tài chính rõ ràng, minh bạch."
    },
    {
      icon: Globe,
      title: "Bảo trì thông minh",
      description: "Tối ưu thời gian hoạt động thiết bị với bảo trì dự đoán và lập lịch tự động."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              TÍNH NĂNG NỔI BẬT CỦA <span className="text-blue-600">QUẢN TRỊ SỐ</span> CHO GIÁO DỤC
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed pl-13">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center">
              <div className="text-blue-600">
                <Cog className="h-32 w-32" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
