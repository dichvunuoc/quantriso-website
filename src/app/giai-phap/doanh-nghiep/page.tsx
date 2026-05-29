import { 
  Search,
  Target,
  Rocket,
  Users,
  BarChart3,
  Cog,
  TrendingUp,
  DollarSign,
  Brain,
  MessageCircle,
  Globe,
  Zap,
  Database,
  Layers,
  Settings,
  FileText,
  ClipboardCheck,
  Calculator,
  GraduationCap
} from 'lucide-react';
import Link from 'next/link';
import HeroSection from '@/components/giai-phap/HeroSection';
import TimelineStep from '@/components/giai-phap/TimelineStep';
import BenefitBox from '@/components/giai-phap/BenefitBox';
import CTASection from '@/components/giai-phap/CTASection';
import FeatureCard from '@/components/giai-phap/FeatureCard';

const Business = () => {
  const handleCTAClick = () => {
    console.log('CTA clicked');
  };

  const consultingSteps = [
    {
      icon: <Search size={24} />,
      title: "Khảo sát và phân tích",
      description: "Đánh giá hiện trạng, xác định nhu cầu và cơ hội số hóa cho doanh nghiệp"
    },
    {
      icon: <Target size={24} />,
      title: "Xây dựng chiến lược",
      description: "Thiết kế lộ trình chuyển đổi số phù hợp với mục tiêu và ngân sách"
    },
    {
      icon: <Rocket size={24} />,
      title: "Triển khai giải pháp",
      description: "Thực hiện các dự án số hóa theo kế hoạch với đội ngũ chuyên gia"
    },
    {
      icon: <Users size={24} />,
      title: "Đào tạo và hỗ trợ",
      description: "Đào tạo nhân viên và hỗ trợ vận hành sau triển khai"
    }
  ];

  const trainingCourses = [
    {
      icon: <Brain size={24} />,
      title: "AI cho lãnh đạo",
      description: "Chiến lược AI, quản trị dữ liệu và ra quyết định thông minh",
      target: "C-level, Quản lý cấp cao"
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Digital Marketing & Sales",
      description: "Marketing số, CRM, tự động hóa quy trình bán hàng",
      target: "Trưởng phòng Marketing, Sales"
    },
    {
      icon: <Cog size={24} />,
      title: "Quản trị vận hành số",
      description: "ERP, quản lý chuỗi cung ứng, tối ưu hóa quy trình",
      target: "Quản lý vận hành, IT"
    },
    {
      icon: <Users size={24} />,
      title: "Nhân sự số và Culture",
      description: "HRM số, văn hóa chuyển đổi số, quản lý tài năng",
      target: "Phòng nhân sự, Team leader"
    }
  ];

  const aiTools = [
    {
      icon: <FileText size={24} />,
      title: "Tạo nội dung thông minh",
      description: "AI tạo content marketing, mô tả sản phẩm, email campaign tự động"
    },
    {
      icon: <MessageCircle size={24} />,
      title: "Trợ lý ảo doanh nghiệp",
      description: "Chatbot thông minh hỗ trợ khách hàng và nhân viên 24/7"
    },
    {
      icon: <Globe size={24} />,
      title: "SEO và Marketing AI",
      description: "Tối ưu hóa từ khóa, phân tích đối thủ, tự động hóa quảng cáo"
    },
    {
      icon: <Target size={24} />,
      title: "Cá nhân hóa trải nghiệm",
      description: "Đề xuất sản phẩm, nội dung phù hợp cho từng khách hàng"
    }
  ];

  const efficiencyBenefits = [
    {
      icon: <Zap size={16} />,
      title: "Tăng năng suất 40%",
      description: "Tự động hóa quy trình"
    },
    {
      icon: <BarChart3 size={16} />,
      title: "Giảm sai sót 80%",
      description: "Quy trình chuẩn hóa"
    },
    {
      icon: <Users size={16} />,
      title: "Tăng sự hài lòng",
      description: "Nhân viên và khách hàng"
    }
  ];

  const managementBenefits = [
    {
      icon: <Database size={16} />,
      title: "Dữ liệu tập trung",
      description: "Báo cáo realtime chính xác"
    },
    {
      icon: <Settings size={16} />,
      title: "Quản lý từ xa",
      description: "Điều hành mọi lúc mọi nơi"
    },
    {
      icon: <Target size={16} />,
      title: "Quyết định thông minh",
      description: "Dựa trên dữ liệu thực tế"
    }
  ];

  const competitiveBenefits = [
    {
      icon: <TrendingUp size={16} />,
      title: "Dẫn đầu thị trường",
      description: "Công nghệ tiên tiến"
    },
    {
      icon: <Rocket size={16} />,
      title: "Đổi mới nhanh",
      description: "Thích ứng xu hướng"
    },
    {
      icon: <Globe size={16} />,
      title: "Mở rộng dễ dàng",
      description: "Scale up không giới hạn"
    }
  ];

  const financialBenefits = [
    {
      icon: <DollarSign size={16} />,
      title: "Tăng doanh thu 25%",
      description: "Marketing hiệu quả"
    },
    {
      icon: <TrendingUp size={16} />,
      title: "Giảm chi phí 30%",
      description: "Tối ưu vận hành"
    },
    {
      icon: <BarChart3 size={16} />,
      title: "ROI tích cực",
      description: "Hoàn vốn trong 6-12 tháng"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <HeroSection
        backgroundImage={"/images/doanh-nghiep-hero.png"}
        title="Giải pháp số hóa toàn diện cho Doanh nghiệp"
        description="Đồng hành cùng doanh nghiệp chuyển đổi số, tối ưu hóa vận hành và tăng trưởng bền vững với công nghệ AI tiên tiến"
        ctaText="Khám phá ngay"
      />

      {/* Consulting Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white dark:from-slate-950 dark:to-slate-900/40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Tư vấn <span className="gradient-text">số hóa quản trị</span> doanh nghiệp
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Quy trình tư vấn chuyên nghiệp từ phân tích hiện trạng đến triển khai hoàn chỉnh giải pháp số hóa
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto mb-12">
            {consultingSteps.map((step, index) => (
              <TimelineStep
                key={index}
                icon={step.icon}
                title={step.title}
                description={step.description}
                number={index + 1}
                isLast={index === consultingSteps.length - 1}
              />
            ))}
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            <BenefitBox
              title="Hiệu suất vận hành"
              benefits={efficiencyBenefits}
              className="bg-gradient-to-br from-green-50 to-white dark:from-emerald-950/20 dark:to-slate-950/50 border-green-200 dark:border-emerald-900/30"
            />
            <BenefitBox
              title="Quản trị hiện đại"
              benefits={managementBenefits}
              className="bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-slate-950/50 border-purple-200 dark:border-purple-900/30"
            />
            <BenefitBox
              title="Lợi thế cạnh tranh"
              benefits={competitiveBenefits}
              className="bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-slate-950/50 border-orange-200 dark:border-orange-900/30"
            />
            <BenefitBox
              title="Chi phí & Doanh thu"
              benefits={financialBenefits}
              className="bg-gradient-to-br from-red-50 to-white dark:from-red-950/20 dark:to-slate-950/50 border-red-200 dark:border-red-900/30"
            />
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-20 bg-background" id="training">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Các khóa <span className="gradient-text">đào tạo doanh nghiệp</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Chương trình đào tạo chuyên sâu cho từng cấp độ quản lý, giúp doanh nghiệp phát triển nhân lực số
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainingCourses.map((course, index) => (
              <div key={index} className="group card-elegant bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/50 rounded-xl overflow-hidden">
                <div className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#5baaff] to-[#3386e6] flex items-center justify-center text-white">
                    {course.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground text-center">{course.title}</h3>
                  <p className="text-muted-foreground text-center mb-4 leading-relaxed">{course.description}</p>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4">
                      <p className="text-sm font-medium text-primary text-center">Đối tượng phù hợp:</p>
                      <p className="text-sm text-muted-foreground text-center">{course.target}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Store Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white dark:from-slate-950 dark:to-slate-900/40" id="apps">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Kho ứng dụng <span className="gradient-text">số hóa quản trị</span> hợp nhất
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hệ sinh thái mini-app tích hợp hoàn chỉnh cho mọi phòng ban trong doanh nghiệp
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Mini-app Diagram */}
            <div className="bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/50 rounded-3xl p-8 shadow-xl mb-12">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white mb-4 mx-auto">
                    <Users size={40} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">CRM</h3>
                  <p className="text-muted-foreground text-sm">Quản lý khách hàng</p>
                </div>

                <div className="text-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white mb-4 mx-auto">
                    <Layers size={40} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">ERP</h3>
                  <p className="text-muted-foreground text-sm">Quản lý tài nguyên</p>
                </div>

                <div className="text-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white mb-4 mx-auto">
                    <Users size={40} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">HRM</h3>
                  <p className="text-muted-foreground text-sm">Quản lý nhân sự</p>
                </div>
              </div>

              <div className="mt-12 grid md:grid-cols-4 gap-6 text-center">
                <div className="flex items-center space-x-2">
                  <Database className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium">Dữ liệu liên thông</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium">Báo cáo đa chiều</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Settings className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium">Tích hợp mở</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium">Truy cập mọi nơi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tools Section */}
      <section className="py-20 bg-background" id="ai-tools">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Bộ công cụ <span className="gradient-text">AI</span> cho doanh nghiệp
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ứng dụng trí tuệ nhân tạo để tự động hóa và tối ưu hóa các hoạt động kinh doanh
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {aiTools.map((tool, index) => (
              <FeatureCard
                key={index}
                icon={tool.icon}
                title={tool.title}
                description={tool.description}
                className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-900 dark:to-slate-950 border border-blue-100/50 dark:border-slate-800/50"
              />
            ))}
          </div>

          <div className="mt-12 max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-8 text-white text-center shadow-xl">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">
                AI Assessment Năng lực Công nghệ
              </h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Đánh giá miễn phí mức trưởng thành số hóa doanh nghiệp. Nhận điểm số,
                biểu đồ radar, roadmap 6 tháng và báo cáo PDF chi tiết.
              </p>
              <Link
                href="/he-sinh-thai/cho-ung-dung/22/assessment"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-100 text-indigo-700 dark:text-indigo-800 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-white transition-colors"
              >
                <BarChart3 size={20} />
                Bắt đầu đánh giá miễn phí
              </Link>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-8 text-white text-center shadow-xl">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calculator size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">
                Công cụ tính thuế
              </h3>
              <p className="text-amber-100 mb-6 leading-relaxed">
                Tính nhanh VAT, TNDN, BHXH, lương Gross/Net và lợi nhuận sau thuế —
                công cụ tham khảo cho kế toán và HR.
              </p>
              <Link
                href="/he-sinh-thai/cho-ung-dung/23/tax-calculator"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-100 text-amber-700 dark:text-amber-800 font-semibold px-8 py-3 rounded-xl hover:bg-amber-50 dark:hover:bg-white transition-colors"
              >
                <Calculator size={20} />
                Mở máy tính thuế
              </Link>
            </div>

            <div className="bg-gradient-to-br from-teal-600 to-emerald-700 rounded-2xl p-8 text-white text-center shadow-xl">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">
                Trợ lý Onboarding Nội bộ
              </h3>
              <p className="text-teal-100 mb-6 leading-relaxed">
                Chatbot hỗ trợ nhân viên mới giải đáp quy trình, chính sách và văn hóa
                công ty — giảm tải cho HR, không cần hỗ trợ 1-1.
              </p>
              <Link
                href="/he-sinh-thai/cho-ung-dung/25/onboarding"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-100 text-teal-700 dark:text-teal-800 font-semibold px-8 py-3 rounded-xl hover:bg-teal-50 dark:hover:bg-white transition-colors"
              >
                <GraduationCap size={20} />
                Dùng thử chatbot
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Sẵn sàng bứt phá cùng AI & Chuyển đổi số"
        ctaText="Đặt lịch hẹn"
      />
    </div>
  );
};

export default Business;