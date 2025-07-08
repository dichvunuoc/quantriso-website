import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      title: "Tái tạo doanh nghiệp toàn diện",
      description: "Hỗ trợ doanh nghiệp thực hiện chuyển đổi toàn diện về cấu trúc, quy trình và văn hóa tổ chức.",
      icon: "🏢"
    },
    {
      title: "Kiến tạo văn hóa doanh nghiệp",
      description: "Xây dựng và phát triển văn hóa doanh nghiệp phù hợp với định hướng chiến lược.",
      icon: "🎯"
    },
    {
      title: "Đánh giá nhân sự",
      description: "Áp dụng các công cụ đánh giá nhân sự tiên tiến từ Hogan Assessments và SHRM.",
      icon: "👥"
    },
    {
      title: "Kế hoạch đào tạo",
      description: "Thiết kế và triển khai các chương trình đào tạo phát triển năng lực nhân sự.",
      icon: "📚"
    },
    {
      title: "Xây dựng tư duy năng lực",
      description: "Phát triển tư duy và kỹ năng lãnh đạo dựa trên phương pháp FranklinCovey.",
      icon: "🧠"
    },
    {
      title: "Hệ thống quản lý",
      description: "Thiết kế và tối ưu hóa hệ thống quản lý doanh nghiệp hiệu quả.",
      icon: "⚙️"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            GIẢI PHÁP TƯ VẤN CHUYÊN SÂU
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            QTS Consulting cung cấp các giải pháp tư vấn toàn diện, kết hợp tinh hoa quản trị thế giới 
            với hiểu biết sâu sắc về thị trường Việt Nam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-6 hover:shadow-elegant transition-all duration-300 group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-bold text-xl mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;