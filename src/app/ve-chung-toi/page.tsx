
"use client";
import { easeInOut, motion } from 'motion/react';
import { Button } from "@/components/ui/button";
import { 
  Target, 
  Users, 
  Award, 
  Lightbulb,
  CheckCircle,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Calendar
} from "lucide-react";
import Image from "next/image";
import Link from 'next/link';

const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeInOut } },
};

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Tầm nhìn chiến lược",
      description: "Trở thành hệ sinh thái quản trị doanh nghiệp số toàn diện và tin cậy nhất tại Việt Nam, nâng tầm năng lực vận hành cho 10,000+ doanh nghiệp trong nước."
    },
    {
      icon: Users,
      title: "Sứ mệnh phụng sự",
      description: "May đo các ứng dụng số hóa đơn giản, chuyên sâu giúp doanh nghiệp tiết kiệm 80% thời gian xử lý thủ công và tối ưu chi phí tối đa."
    },
    {
      icon: Award,
      title: "Giá trị tin cậy",
      description: "Đặt tính an toàn bảo mật thông tin và sự tuân thủ pháp lý cao nhất (VAS, Thông tư 200) làm nền móng bền vững cho mọi giải pháp."
    },
    {
      icon: Lightbulb,
      title: "Không ngừng đổi mới",
      description: "Liên tục tích hợp và cải tiến các thuật toán Trí tuệ Nhân tạo (QTS AI) để mang lại hiệu năng tự động hóa đột phá cho tổ chức."
    }
  ];

  const milestones = [
    { year: "2020", event: "Thành lập công ty với định hướng R&D nền tảng số hóa quản trị cho thị trường trong nước." },
    { year: "2021", event: "Ra mắt hệ thống iClass LMS & Lesson Plan phục vụ cho hơn 50+ trường học liên cấp." },
    { year: "2022", event: "Mở rộng phân hệ doanh nghiệp, đạt mốc 200+ doanh nghiệp vừa và nhỏ tin tưởng áp dụng." },
    { year: "2023", event: "Vinh danh Top 10 sản phẩm công nghệ chuyển đổi số xuất sắc tại Diễn đàn Công nghệ Quốc gia." },
    { year: "2024", event: "Chính thức tích hợp hệ sinh thái AI Agent (Trợ lý ảo nội bộ) phục vụ 1,000+ khách hàng toàn quốc." }
  ];

  const team = [
    {
      name: "Đặng Bình Tân",
      position: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "15+ năm quản lý vận hành công nghệ và cố vấn lộ trình chuyển đổi số cho hàng trăm doanh nghiệp tại Việt Nam."
    },
    {
      name: "Trần Thị Diễm Quỳnh",
      position: "CTO",
      image: "https://images.unsplash.com/photo-1736321846342-79d0b17d5d85?w=300&h=300&fit=crop&crop=face",
      description: "Chuyên gia cao cấp về kiến trúc hệ thống cloud, bảo mật an ninh mạng và phát triển giải pháp AI nghiệp vụ."
    },
    {
      name: "Lê Trọng Hữu",
      position: "Head of Product",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "Dẫn dắt phát triển các sản phẩm mini-app, tối ưu hóa trải nghiệm người dùng theo thói quen doanh nghiệp Việt."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      
      {/* Hero Section */}
      <section className="relative pt-[160px] pb-[100px] bg-grid-pattern dark:bg-grid-pattern-dark border-b border-slate-100 dark:border-slate-800/60 overflow-hidden">
        {/* Glow lights */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] glow-orb rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] glow-orb-cyan rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6">
            {/* Breadcrumb representation */}
            <div className="flex items-center justify-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Link href="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
              <span>/</span>
              <span className="text-slate-600 dark:text-slate-400">Về chúng tôi</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-900 to-blue-900 dark:from-white dark:via-cyan-200 dark:to-blue-400">
              Câu chuyện Quản trị số
            </h1>
            
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Kiến tạo nền tảng quản trị số nghiệp vụ tối giản, tin cậy hàng đầu cho sự phát triển vững mạnh của doanh nghiệp Việt Nam.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
                <span>📖 Hành trình R&D</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                Thấu hiểu sâu sắc thách thức số hóa địa phương
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                Được thành lập từ năm 2020, Quản trị số ra đời với một tầm nhìn mãnh liệt: Xóa bỏ những phần mềm quản trị cồng kềnh ngoại nhập bằng cách cung cấp các mini-app nghiệp vụ cực kỳ tối giản, hiệu quả và tối ưu hóa riêng cho thị trường Việt Nam.
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                Trải qua 6 năm không ngừng hoàn thiện giải pháp, chúng tôi tin rằng chuyển đổi số chỉ thực sự thành công khi phần mềm đáp ứng hoàn hảo thói quen làm việc thực tế, phù hợp với chính sách pháp lý kế toán nước nhà và mang lại giá trị hoàn vốn (ROI) nhanh nhất cho tổ chức.
              </p>
              <div className="pt-2">
                <Link href="/contact">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold py-6 px-8 shadow-lg shadow-blue-500/10 cursor-pointer">
                    Hợp tác cùng chúng tôi
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Images layout */}
            <div className="grid grid-cols-2 gap-6 relative">
              <div className="absolute inset-0 bg-blue-600/5 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800/60 transform -rotate-1">
                <Image
                  width={600}
                  height={450}
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=380&fit=crop"
                  alt="Team working"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 mt-12 transform rotate-1">
                <Image
                  width={600}
                  height={450}
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=380&fit=crop"
                  alt="Modern office"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50/40 dark:bg-slate-900/20 border-y border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
              <span>💎 Nguyên tắc cốt lõi</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Giá trị định hình sản phẩm
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base max-w-2xl mx-auto">
              Chúng tôi xây dựng sản phẩm và đồng hành cùng khách hàng dựa trên bốn trụ cột giá trị bất biến.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div 
                  key={index} 
                  className="bg-white dark:bg-slate-900/40 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col items-start"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 rounded-xl flex items-center justify-center text-blue-600 mb-5 shadow-sm shrink-0">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-medium">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
              <span>📈 Chặng đường chuyển mình</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Hành trình phát triển
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base max-w-xl mx-auto">
              Nhìn lại những cột mốc dấu ấn đáng nhớ khẳng định chất lượng và sự tin tưởng.
            </p>
          </div>
          
          <div className="relative border-l border-slate-200/80 dark:border-slate-700 ml-4 space-y-8 pl-8">
            {milestones.map((milestone, index) => (
              <motion.div 
                key={index} 
                className="relative space-y-1.5"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                {/* Dot */}
                <span className="absolute -left-11 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                  <CheckCircle size={14} className="fill-emerald-50" />
                </span>
                
                <div className="text-lg font-extrabold text-blue-600 font-mono">
                  {milestone.year}
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-sm font-semibold leading-relaxed">
                  {milestone.event}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Leadership */}
      <section className="py-24 bg-slate-50/40 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
              <span>👥 Bộ máy điều hành</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Đội ngũ lãnh đạo
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base max-w-xl mx-auto">
              Chuyên nghiệp, nhiệt huyết và cam kết sát cánh cùng sự tăng trưởng bền vững của bạn.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div 
                key={index} 
                className="bg-white dark:bg-slate-900/40 rounded-3xl p-8 border border-slate-200/50 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-500 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-24 h-24 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700 mb-5 shrink-0 shadow-sm">
                  <Image
                    width={100}
                    height={100}
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 mb-1">
                  {member.name}
                </h3>
                <p className="text-xs text-blue-600 font-bold tracking-wider uppercase mb-4">
                  {member.position}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-semibold">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <div className="container mx-auto px-4 my-16">
        <motion.section 
          className="py-16 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.03] pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">
              Sẵn sàng đồng hành phát triển số?
            </h2>
            <p className="text-base text-slate-400 max-w-2xl mx-auto">
              Đặt lịch làm việc trực tiếp cùng đội ngũ kỹ sư giải pháp để May đo hệ thống quản lý riêng biệt cho doanh nghiệp của bạn.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-300 text-xs font-semibold max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-2 bg-slate-900/60 border border-slate-800 px-4 py-3 rounded-xl">
                <Mail size={16} className="text-blue-400" />
                <span>info@quantriso.vn</span>
              </div>
              <div className="flex items-center justify-center space-x-2 bg-slate-900/60 border border-slate-800 px-4 py-3 rounded-xl">
                <Phone size={16} className="text-blue-400" />
                <span>+84 981 325 335</span>
              </div>
              <div className="flex items-center justify-center space-x-2 bg-slate-900/60 border border-slate-800 px-4 py-3 rounded-xl">
                <MapPin size={16} className="text-blue-400" />
                <span>Hà Nội & TP. HCM</span>
              </div>
            </div>
            
            <div className="pt-2">
              <Link href="/contact">
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-bold py-6 px-8 shadow-lg shadow-blue-500/15 cursor-pointer">
                  <Calendar className="mr-2 h-4 w-4" />
                  Đặt lịch tư vấn miễn phí
                </Button>
              </Link>
            </div>
          </div>
        </motion.section>
      </div>

    </div>
  );
};

export default About;
