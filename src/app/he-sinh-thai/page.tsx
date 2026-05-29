
"use client";

import { easeInOut, motion } from 'motion/react';
import { Button } from "@/components/ui/button";
import {
  Store,
  MessageSquare,
  GraduationCap,
  Bot,
  Cpu,
  ArrowRight,
  Calendar,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Layers,
  CheckCircle,
} from "lucide-react";
import Link from 'next/link';

const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeInOut } },
};

const ecosystems = [
  {
    icon: Store,
    title: "Chợ Ứng dụng",
    description: "30+ mini-app nghiệp vụ tối giản — từ kế toán, nhân sự đến quản lý kho — sẵn sàng triển khai tức thì, không cần IT.",
    href: "/he-sinh-thai/cho-ung-dung",
    tag: "30+ Apps",
    highlights: ["Kế toán, hóa đơn điện tử", "Quản lý nhân sự & chấm công", "CRM & chăm sóc khách hàng"],
  },
  {
    icon: MessageSquare,
    title: "Tư vấn",
    description: "Chuyên gia đồng hành lên lộ trình chuyển đổi số toàn diện — từ khảo sát hiện trạng đến triển khai vận hành.",
    href: "/he-sinh-thai/tu-van",
    tag: "Chuyên gia",
    highlights: ["Khảo sát & đánh giá hiện trạng", "Thiết kế lộ trình chuyển đổi", "Giám sát triển khai thực tế"],
  },
  {
    icon: GraduationCap,
    title: "Đào tạo",
    description: "Chương trình huấn luyện số hóa được thiết kế thực chiến, nâng cao năng lực nội bộ và rút ngắn thời gian onboard.",
    href: "/he-sinh-thai/dao-tao",
    tag: "Đào tạo",
    highlights: ["Khóa học trực tuyến & trực tiếp", "Chứng chỉ nghiệp vụ số", "Học liệu cập nhật thường xuyên"],
  },
  {
    icon: Bot,
    title: "AI Agent",
    description: "Trợ lý ảo nội bộ thông minh — tự động hóa quy trình phức tạp, hỗ trợ ra quyết định và giảm tải nhân sự.",
    href: "/he-sinh-thai/ai-agent",
    tag: "AI",
    highlights: ["Chatbot nghiệp vụ tiếng Việt", "Tự động hóa phê duyệt", "Phân tích dữ liệu thời gian thực"],
  },
  {
    icon: Cpu,
    title: "QTS iOT",
    description: "Kết nối thiết bị thực với nền tảng số — giám sát vận hành theo thời gian thực và cảnh báo tự động.",
    href: "/he-sinh-thai/qts-iot",
    tag: "IoT",
    highlights: ["Giám sát thiết bị 24/7", "Cảnh báo bất thường tức thì", "Dashboard vận hành trực quan"],
  },
];

const stats = [
  { value: "30+", label: "Mini-apps nghiệp vụ" },
  { value: "1,000+", label: "Doanh nghiệp tin dùng" },
  { value: "80%", label: "Giảm xử lý thủ công" },
  { value: "48h", label: "Triển khai nhanh nhất" },
];

const HeSinhThai = () => {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">

      {/* Hero Section */}
      <section className="relative pt-[160px] pb-[100px] bg-grid-pattern dark:bg-grid-pattern-dark border-b border-slate-100 dark:border-slate-800/60 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] glow-orb rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] glow-orb-cyan rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Link href="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
              <span>/</span>
              <span className="text-slate-600 dark:text-slate-400">Hệ sinh thái</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-900 to-blue-900 dark:from-white dark:via-cyan-200 dark:to-blue-400">
              Hệ sinh thái Quản trị số
            </h1>

            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Một hệ sinh thái toàn diện — từ ứng dụng nghiệp vụ, tư vấn chuyên gia, đào tạo thực chiến đến AI Agent và kết nối IoT — chuẩn bị đầy đủ cho hành trình chuyển đổi số của tổ chức bạn.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link href="/he-sinh-thai/cho-ung-dung">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold py-6 px-8 shadow-lg shadow-blue-500/10 cursor-pointer">
                  Khám phá Chợ ứng dụng
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border border-slate-200 dark:border-slate-700 hover:border-blue-300 text-slate-600 dark:text-slate-300 rounded-xl font-bold py-6 px-8 cursor-pointer">
                  Tư vấn miễn phí
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-12 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="text-3xl lg:text-4xl font-black text-blue-600 mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Cards */}
      <section className="py-24 bg-slate-50/40 dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
              <span>🌐 5 trụ cột hệ sinh thái</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Toàn bộ năng lực số, một nền tảng
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base max-w-2xl mx-auto">
              Mỗi trụ cột được thiết kế để giải quyết một nhóm thách thức cụ thể, kết hợp lại tạo thành hệ sinh thái chuyển đổi số toàn diện.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-white dark:bg-slate-900/40 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800/40 transition-all duration-300 flex flex-col group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-2.5 py-1 rounded-full tracking-wider uppercase">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-medium mb-5 flex-1">
                    {item.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                        <CheckCircle size={12} className="text-emerald-500 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <Link href={item.href} className="mt-auto">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:text-blue-700 transition-colors">
                      Tìm hiểu thêm
                      <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}

            {/* CTA Card */}
            <motion.div
              className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 border border-blue-500/30 shadow-sm flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ecosystems.length * 0.08 }}
            >
              <div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-5">
                  <Layers size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-extrabold text-white mb-2">
                  Giải pháp theo ngành
                </h3>
                <p className="text-blue-100 text-xs leading-relaxed font-medium mb-5">
                  Khám phá các gói giải pháp được tối ưu hóa riêng cho từng lĩnh vực: chính quyền, giáo dục, doanh nghiệp.
                </p>
              </div>
              <Link href="/giai-phap">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  Xem giải pháp theo ngành
                  <ChevronRight size={14} />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
              <span>⚡ Quy trình đơn giản</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Bắt đầu chỉ trong 3 bước
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Khảo sát nhu cầu",
                description: "Đội ngũ tư vấn đánh giá hiện trạng, xác định điểm đau và đề xuất lộ trình phù hợp nhất.",
              },
              {
                step: "02",
                title: "Triển khai mini-app",
                description: "Cài đặt và cấu hình các ứng dụng nghiệp vụ phù hợp — không cần IT, hoàn tất trong 48 giờ.",
              },
              {
                step: "03",
                title: "Vận hành & tối ưu",
                description: "Theo dõi hiệu quả, đào tạo nhân sự và liên tục nâng cấp cùng đội ngũ hỗ trợ chuyên sâu.",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                className="relative text-center space-y-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-5xl font-black text-slate-100 dark:text-slate-800 select-none">{step.step}</div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-medium">{step.description}</p>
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
              Sẵn sàng xây dựng hệ sinh thái số?
            </h2>
            <p className="text-base text-slate-400 max-w-2xl mx-auto">
              Đặt lịch tư vấn miễn phí với đội ngũ chuyên gia để khám phá trụ cột nào phù hợp nhất với tổ chức của bạn.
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

export default HeSinhThai;
