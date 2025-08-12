import { 
  Monitor,
  Cpu,
  BookOpen,
  Brain,
  Headphones,
  Languages,
  Users,
  Presentation,
  Gamepad2,
  GraduationCap,
  ClipboardList,
  BarChart3,
  Laptop,
  Globe,
  FileText
} from 'lucide-react';
import HeroSection from '@/components/giai-phap/HeroSection';
import FeatureCard from '@/components/giai-phap/FeatureCard';
import BenefitBox from '@/components/giai-phap/BenefitBox';
import TimelineStep from '@/components/giai-phap/TimelineStep';
import CTASection from '@/components/giai-phap/CTASection';

const Education = () => {
  const menuItems = [
    { name: 'iClass', href: '/education' },
    { name: 'iLab', href: '/education#ilab' },
    { name: 'Bộ công cụ', href: '/education#tools' },
    { name: 'LMS', href: '/education#lms' },
    { name: 'Khóa học AI', href: '/education#training' }
  ];

  const handleCTAClick = () => {
    console.log('CTA clicked');
  };

  const iClassFeatures = {
    hardware: [
      { icon: <Monitor size={20} />, title: "Bảng tương tác thông minh", description: "Màn hình cảm ứng 4K, đa điểm" },
      { icon: <Laptop size={20} />, title: "Máy tính bảng học sinh", description: "Thiết bị cá nhân cho từng học sinh" },
      { icon: <Cpu size={20} />, title: "Hệ thống mạng cao cấp", description: "Kết nối wifi 6, tốc độ cao" }
    ],
    software: [
      { icon: <Presentation size={20} />, title: "Phần mềm quản lý lớp", description: "Điều khiển thiết bị, chia sẻ màn hình" },
      { icon: <ClipboardList size={20} />, title: "Hệ thống đánh giá", description: "Kiểm tra, bài tập trực tuyến" },
      { icon: <BarChart3 size={20} />, title: "Báo cáo học tập", description: "Theo dõi tiến độ chi tiết" }
    ],
    content: [
      { icon: <BookOpen size={20} />, title: "Thư viện bài giảng", description: "Hàng nghìn bài giảng chất lượng cao" },
      { icon: <Gamepad2 size={20} />, title: "Game giáo dục", description: "Học tập qua trò chơi tương tác" },
      { icon: <FileText size={20} />, title: "Tài liệu số", description: "SGK, SBT điện tử đa dạng" }
    ],
    ai: [
      { icon: <Brain size={20} />, title: "AI cá nhân hóa", description: "Đề xuất nội dung phù hợp từng học sinh" },
      { icon: <Users size={20} />, title: "Trợ lý ảo", description: "Hỗ trợ giải đáp thắc mắc 24/7" },
      { icon: <BarChart3 size={20} />, title: "Phân tích học tập", description: "Đánh giá năng lực, dự đoán kết quả" }
    ]
  };

  const toolFeatures = [
    {
      icon: <Users size={24} />,
      title: "Tương tác đa chiều",
      description: "Kết nối giáo viên - học sinh - phụ huynh trong không gian học tập số"
    },
    {
      icon: <BookOpen size={24} />,
      title: "Thư viện bài giảng",
      description: "Kho tài nguyên khổng lồ với hàng nghìn bài giảng chất lượng cao"
    },
    {
      icon: <Monitor size={24} />,
      title: "Đa phương tiện",
      description: "Tích hợp video, âm thanh, hình ảnh, mô phỏng 3D sinh động"
    },
    {
      icon: <Presentation size={24} />,
      title: "Soạn giảng mạnh mẽ",
      description: "Công cụ tạo bài giảng trực quan, tương tác với AI hỗ trợ"
    },
    {
      icon: <Globe size={24} />,
      title: "LMS tích hợp",
      description: "Quản lý khóa học, bài tập, đánh giá toàn diện"
    },
    {
      icon: <Gamepad2 size={24} />,
      title: "Game hóa học tập",
      description: "Biến học tập thành trò chơi thú vị, tăng động lực học"
    }
  ];

  const trainingModules = [
    {
      icon: <Brain size={24} />,
      title: "AI trong giáo dục",
      description: "Ứng dụng AI để cá nhân hóa học tập và quản lý lớp học hiệu quả"
    },
    {
      icon: <Monitor size={24} />,
      title: "Công nghệ giảng dạy",
      description: "Sử dụng bảng thương tác, AR/VR và các thiết bị số hiện đại"
    },
    {
      icon: <Presentation size={24} />,
      title: "Thiết kế bài giảng số",
      description: "Tạo nội dung giảng dạy tương tác, hấp dẫn với công nghệ"
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Đánh giá và phân tích",
      description: "Sử dụng dữ liệu để theo dõi và cải thiện kết quả học tập"
    }
  ];

  const teacherBenefits = [
    {
      icon: <Presentation size={16} />,
      title: "Giảng dạy hiệu quả",
      description: "Công cụ hỗ trợ giảng dạy hiện đại"
    },
    {
      icon: <Brain size={16} />,
      title: "Tiết kiệm thời gian",
      description: "Tự động hóa việc chấm bài, báo cáo"
    },
    {
      icon: <Users size={16} />,
      title: "Tương tác tốt hơn",
      description: "Kết nối chặt chẽ với học sinh"
    }
  ];

  const studentBenefits = [
    {
      icon: <Gamepad2 size={16} />,
      title: "Học tập thú vị",
      description: "Trải nghiệm học tập tương tác"
    },
    {
      icon: <BarChart3 size={16} />,
      title: "Theo dõi tiến độ",
      description: "Biết rõ điểm mạnh, điểm yếu"
    },
    {
      icon: <Brain size={16} />,
      title: "Học cá nhân hóa",
      description: "Nội dung phù hợp năng lực"
    }
  ];

  const schoolBenefits = [
    {
      icon: <GraduationCap size={16} />,
      title: "Nâng cao chất lượng",
      description: "Kết quả học tập tốt hơn"
    },
    {
      icon: <Globe size={16} />,
      title: "Danh tiếng hiện đại",
      description: "Hình ảnh trường học tiên tiến"
    },
    {
      icon: <BarChart3 size={16} />,
      title: "Quản lý hiệu quả",
      description: "Báo cáo chi tiết, chính xác"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <HeroSection
        backgroundImage={"/images/business1.jpg"}
        title="Hệ sinh thái giáo dục số toàn diện"
        description="Giải pháp công nghệ giáo dục tiên tiến, biến đổi hoàn toàn trải nghiệm dạy và học với AI, thực tế ảo và các công cụ tương tác hiện đại"
        ctaText="Khám phá ngay"
      />

      {/* iClass Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Phòng học thông minh <span className="gradient-text">iClass</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Giải pháp lớp học số hoàn chỉnh với công nghệ tiên tiến, tạo môi trường học tập tương tác và hiệu quả
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-[#5baaff] text-center">Phần cứng</h3>
              {iClassFeatures.hardware.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-[#5baaff] text-center">Phần mềm</h3>
              {iClassFeatures.software.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-[#5baaff] text-center">Nội dung số</h3>
              {iClassFeatures.content.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-[#5baaff] text-center">AI</h3>
              {iClassFeatures.ai.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* iLab Section */}
      <section className="py-20 bg-background" id="ilab">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
                Phòng ngoại ngữ thông minh <span className="gradient-text">iLab</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Giải pháp học ngoại ngữ hiện đại với công nghệ AI, đáp ứng đầy đủ Thông tư 38 & 39/2021 của Bộ GD&ĐT về dạy và học ngoại ngữ.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Headphones className="w-6 h-6 text-primary" />
                  <span>Hệ thống âm thanh chuyên nghiệp cho phòng lab</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Languages className="w-6 h-6 text-primary" />
                  <span>AI phát âm chuẩn và chấm điểm tự động</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <span>Thư viện bài học đa dạng, phong phú</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Brain className="w-6 h-6 text-primary" />
                  <span>Học thích ứng cá nhân hóa theo trình độ</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-white rounded-3xl p-8 shadow-xl">
              <div className="text-center">
                <Languages className="w-24 h-24 text-[#5baaff] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Đạt chuẩn Bộ GD&ĐT</h3>
                <p className="text-muted-foreground">Tuân thủ Thông tư 38 & 39/2021</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white" id="tools">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Bộ công cụ dạy học <span className="gradient-text">định hướng năng lực</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hệ thống công cụ toàn diện hỗ trợ giáo viên thiết kế bài giảng hiện đại và học sinh phát triển năng lực tự học
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {toolFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <BenefitBox
              title="Lợi ích cho Giáo viên"
              benefits={teacherBenefits}
            />
            <BenefitBox
              title="Lợi ích cho Học sinh"
              benefits={studentBenefits}
            />
            <BenefitBox
              title="Lợi ích cho Nhà trường"
              benefits={schoolBenefits}
            />
          </div>
        </div>
      </section>

      {/* LMS Section */}
      <section className="py-20 bg-background" id="lms">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Hệ thống phần mềm <span className="gradient-text">quản lý nhà trường (LMS)</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Giải pháp quản lý toàn diện từ khóa học, học sinh đến đánh giá và báo cáo chi tiết
            </p>
          </div>

          <div className="container mx-auto">
            <div className="flex flex-wrap justify-center items-center gap-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5baaff] to-[#3386e6] flex items-center justify-center text-white mb-4 mx-auto">
                  <BookOpen size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Quản lý khóa học</h3>
                <p className="text-muted-foreground text-sm">Tạo, chỉnh sửa và quản lý nội dung học tập</p>
              </div>

              <div className="hidden lg:block w-16 h-0.5 bg-gradient-to-r from-[#5baaff] to-[#3386e6]"></div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5baaff] to-[#3386e6] flex items-center justify-center text-white mb-4 mx-auto">
                  <Users size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Quản lý học sinh</h3>
                <p className="text-muted-foreground text-sm">Theo dõi tiến độ và hoạt động học tập</p>
              </div>

              <div className="hidden lg:block w-16 h-0.5 bg-gradient-to-r from-[#5baaff] to-[#3386e6]"></div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5baaff] to-[#3386e6] flex items-center justify-center text-white mb-4 mx-auto">
                  <ClipboardList size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Đánh giá</h3>
                <p className="text-muted-foreground text-sm">Kiểm tra, bài tập và đánh giá tự động</p>
              </div>

              <div className="hidden lg:block w-16 h-0.5 bg-gradient-to-r from-[#5baaff] to-[#3386e6]"></div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5baaff] to-[#3386e6] flex items-center justify-center text-white mb-4 mx-auto">
                  <BarChart3 size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Báo cáo</h3>
                <p className="text-muted-foreground text-sm">Thống kê chi tiết và phân tích dữ liệu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white" id="training">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Khóa học <span className="gradient-text">AI & Chuyển đổi số</span> cho giáo viên
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Chương trình đào tạo chuyên sâu giúp giáo viên nắm vững công nghệ AI và phương pháp giảng dạy hiện đại
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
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
        </div>
      </section>

      <CTASection
        title="Nâng tầm giáo dục cùng Quantriso"
        ctaText="Liên hệ ngay"
      />
    </div>
  );
};

export default Education;