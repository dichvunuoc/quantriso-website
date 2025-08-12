import { MessageCircle, BookOpen, Pencil, Gamepad2, UserCheck, School } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: MessageCircle,
      title: "Tương tác đa chiều",
      description: "Tăng cường sự tương tác giữa giáo viên và học sinh qua nhiều hình thức khác nhau."
    },
    {
      icon: BookOpen,
      title: "Hơn 1000 mẫu bài giảng có sẵn, thư viện đa phương tiện",
      description: "Kho bài giảng phong phú, đa dạng, hỗ trợ đa phương tiện giúp giảng dạy hiệu quả."
    },
    {
      icon: Pencil,
      title: "Công cụ soạn giảng mạnh mẽ, tích hợp LMS",
      description: "Hỗ trợ giáo viên soạn bài, quản lý lớp học, tích hợp hệ thống quản lý học tập (LMS)."
    },
    {
      icon: Gamepad2,
      title: "Hỗ trợ đa nền tảng, game hóa bài học",
      description: "Truy cập mọi lúc mọi nơi, tăng hứng thú học tập qua các hoạt động game hóa."
    },
    {
      icon: UserCheck,
      title: "Lợi ích cho giáo viên",
      description: "Tiết kiệm thời gian, đổi mới phương pháp."
    },
    {
      icon: School,
      title: "Lợi ích cho học sinh và nhà trường",
      description: "Học sinh: Hứng thú, ghi nhớ tốt hơn. Nhà trường: Nâng cao chất lượng, tạo lợi thế cạnh tranh."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              TÍNH NĂNG NỔI BẬT CỦA <span className="text-blue-600">QUẢN TRỊ SỐ</span> CHO NHÀ TRƯỜNG
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-[40px] h-[40px] bg-blue-100 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 flex-1">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed pl-13">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center">
              <div className="text-blue-600">
                <School className="h-32 w-32" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
