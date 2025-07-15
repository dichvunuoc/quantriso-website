import { Shield, Zap, Users, BarChart3, Cog, Globe } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Quản lý lệnh sản xuất",
      description: "Tự động hóa quy trình sản xuất, theo dõi tiến độ theo thời gian thực, tối ưu hiệu suất vận hành."
    },
    {
      icon: Zap,
      title: "Kiểm soát chất lượng",
      description: "Đảm bảo chất lượng đồng nhất trên mọi dây chuyền với hệ thống kiểm soát tự động."
    },
    {
      icon: Users,
      title: "Kết nối hệ thống linh hoạt",
      description: "Tích hợp mọi phần mềm doanh nghiệp, đồng bộ dữ liệu, tăng khả năng kiểm soát tổng thể."
    },
    {
      icon: BarChart3,
      title: "Quản lý BOM linh hoạt",
      description: "Quản lý định mức nguyên vật liệu linh hoạt, đáp ứng thay đổi sản xuất nhanh chóng."
    },
    {
      icon: Cog,
      title: "Chuẩn hóa chất lượng toàn cầu",
      description: "Áp dụng tiêu chuẩn chất lượng đồng nhất cho nhiều nhà máy, nhiều địa điểm."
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
              TÍNH NĂNG NỔI BẬT CỦA <span className="text-blue-600">QUẢN TRỊ SỐ</span> NGÀNH SẢN XUẤT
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
