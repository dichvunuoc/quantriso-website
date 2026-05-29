import BenefitBox from '@/components/giai-phap/BenefitBox';
import CTASection from '@/components/giai-phap/CTASection';
import FeatureCard from '@/components/giai-phap/FeatureCard';
import HeroSection from '@/components/giai-phap/HeroSection';
import TimelineStep from '@/components/giai-phap/TimelineStep';
import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  FileText, 
  Car, 
  Heart, 
  GraduationCap, 
  ShoppingCart,
  Brain,
  MessageCircle,
  BarChart3,
  AlertTriangle,
  Sprout,
  Camera,
  Users,
  Globe,
  Laptop
} from 'lucide-react';

const Government = () => {
  const menuItems = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Giải pháp', href: '/government' },
    { name: 'Tin tức', href: '/news' },
    { name: 'Liên hệ', href: '/contact' }
  ];

  const handleCTAClick = () => {
    console.log('CTA clicked');
  };

  const appFeatures = [
    {
      icon: <MapPin size={24} />,
      title: "Phản ánh hiện trường",
      description: "Báo cáo tình hình thực tế tại địa phương với hình ảnh và vị trí chính xác"
    },
    {
      icon: <FileText size={24} />,
      title: "Dịch vụ công",
      description: "Tra cứu và thực hiện các thủ tục hành chính trực tuyến nhanh chóng"
    },
    {
      icon: <Car size={24} />,
      title: "Giao thông",
      description: "Cập nhật tình hình giao thông, đăng ký phương tiện, vi phạm"
    },
    {
      icon: <Heart size={24} />,
      title: "Y tế",
      description: "Đặt lịch khám bệnh, tra cứu thông tin sức khỏe, y tế cộng đồng"
    },
    {
      icon: <GraduationCap size={24} />,
      title: "Giáo dục",
      description: "Thông tin tuyển sinh, học bổng, hoạt động giáo dục địa phương"
    },
    {
      icon: <ShoppingCart size={24} />,
      title: "Chợ số",
      description: "Kết nối nông sản địa phương với người tiêu dùng trực tuyến"
    }
  ];

  const trainingModules = [
    {
      icon: <Brain size={24} />,
      title: "AI cơ bản và ứng dụng",
      description: "Hiểu biết về AI, machine learning và các ứng dụng thực tế trong quản lý"
    },
    {
      icon: <Globe size={24} />,
      title: "Chuyển đổi số trong hành chính",
      description: "Số hóa quy trình, quản lý dữ liệu và dịch vụ công trực tuyến"
    },
    {
      icon: <Users size={24} />,
      title: "Quản lý cộng đồng thông minh",
      description: "Sử dụng công nghệ để tương tác và phục vụ người dân hiệu quả"
    },
    {
      icon: <Laptop size={24} />,
      title: "Thực hành và triển khai",
      description: "Áp dụng kiến thức vào công việc thực tế, xây dựng kế hoạch số hóa"
    }
  ];

  const aiSolutions = [
    {
      icon: <Camera size={24} />,
      title: "AI Camera thông minh",
      description: "Giám sát an ninh, nhận diện khuôn mặt, phát hiện vi phạm giao thông tự động"
    },
    {
      icon: <MessageCircle size={24} />,
      title: "Chatbot hỗ trợ",
      description: "Tự động trả lời thắc mắc của người dân 24/7, hướng dẫn thủ tục hành chính"
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Phân tích phản ánh",
      description: "Xử lý và phân loại phản ánh của người dân, ưu tiên xử lý các vấn đề cấp bách"
    },
    {
      icon: <AlertTriangle size={24} />,
      title: "Dự báo rủi ro",
      description: "Cảnh báo sớm thiên tai, dịch bệnh, tình hình an ninh dựa trên dữ liệu"
    },
    {
      icon: <Sprout size={24} />,
      title: "AI nông nghiệp",
      description: "Tư vấn canh tác, dự báo thời tiết, phát hiện sâu bệnh qua hình ảnh"
    }
  ];

  const officerBenefits = [
    {
      icon: <Laptop size={16} />,
      title: "Tăng năng suất làm việc",
      description: "Tự động hóa các tác vụ lặp lại"
    },
    {
      icon: <Brain size={16} />,
      title: "Nâng cao kỹ năng số",
      description: "Thành thạo công nghệ AI và số hóa"
    },
    {
      icon: <Users size={16} />,
      title: "Cải thiện dịch vụ",
      description: "Phục vụ người dân tốt hơn"
    }
  ];

  const localBenefits = [
    {
      icon: <Globe size={16} />,
      title: "Chính quyền hiện đại",
      description: "Hình ảnh tiến bộ, minh bạch"
    },
    {
      icon: <BarChart3 size={16} />,
      title: "Hiệu quả quản lý",
      description: "Ra quyết định dựa trên dữ liệu"
    },
    {
      icon: <Heart size={16} />,
      title: "Hài lòng người dân",
      description: "Dịch vụ nhanh chóng, thuận tiện"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <HeroSection
        backgroundImage={"/images/chinh-quyen-hero.png"}
        title="Giải pháp Chuyển đổi số toàn diện cho Chính quyền địa phương"
        description="Nền tảng công nghệ tiên tiến giúp chính quyền địa phương hiện đại hóa hoạt động, nâng cao chất lượng dịch vụ công và tương tác hiệu quả với người dân"
        ctaText="Khám phá ngay"
      />

      {/* Mobile App Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white dark:from-slate-950 dark:to-slate-900/40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 flex flex-col items-center justify-center w-full">
              <img 
                src={"/images/mockup.png"} 
                alt="Mobile App Mockup" 
                className=""
              />
              <a target='_blank' href="https://cudanso.net/">
                <Button size="lg" className="mt-[32px] text-lg px-8 py-4 bg-[#1ca7ec] text-[#fafafa] hover:bg-[#1ca7ec]">
                  Tìm hiểu thêm
                </Button>
              </a>
            </div>
            <div className="order-1">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
                Ứng dụng di động cho <span className="gradient-text">Cư dân Xã</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Kết nối trực tiếp giữa chính quyền và người dân, mang lại sự tiện lợi trong việc tiếp cận dịch vụ công và phản ánh nguyện vọng.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {appFeatures.map((feature, index) => (
                  <FeatureCard
                    key={index}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    hover={false}
                    className="bg-white/50 dark:bg-slate-900/50 border border-slate-100/50 dark:border-slate-800/40"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Khóa đào tạo <span className="gradient-text">AI & Chuyển đổi số</span> cho cán bộ
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Chương trình đào tạo toàn diện giúp cán bộ địa phương nắm vững công nghệ AI và kỹ năng chuyển đổi số
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto mb-12">
            {trainingModules.map((module, index) => (
              <TimelineStep
                key={index}
                icon={module.icon}
                title={module.title}
                description={module.description}
                number={index + 1}
                isLast={index === trainingModules.length - 1}
              />
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <BenefitBox
              title="Lợi ích cho Cán bộ"
              benefits={officerBenefits}
            />
            <BenefitBox
              title="Lợi ích cho Địa phương"
              benefits={localBenefits}
            />
          </div>
        </div>
      </section>

      {/* AI Solutions Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white dark:from-slate-950 dark:to-slate-900/40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Giải pháp <span className="gradient-text">AI</span> cho Chính quyền và Cư dân
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ứng dụng trí tuệ nhân tạo tiên tiến để tối ưu hóa quản lý và nâng cao chất lượng cuộc sống
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiSolutions.slice(0, 5).map((solution, index) => (
              <FeatureCard
                key={index}
                icon={solution.icon}
                title={solution.title}
                description={solution.description}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Bắt đầu hành trình Chuyển đổi số ngay hôm nay"
        ctaText="Đăng ký tư vấn miễn phí"
      />
    </div>
  );
};

export default Government;