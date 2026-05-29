
"use client";

import { easeInOut, motion } from 'motion/react';
import { Button } from "@/components/ui/button";
import {
  Building2,
  School,
  Briefcase,
  ShoppingBag,
  Wrench,
  HeartHandshake,
  ArrowRight,
  Calendar,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  CheckCircle,
  TrendingUp,
  Shield,
  Clock,
} from "lucide-react";
import Link from 'next/link';

const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeInOut } },
};

const solutions = [
  {
    icon: Building2,
    title: "Chính quyền địa phương",
    description: "Số hóa toàn bộ quy trình hành chính công — từ tiếp nhận hồ sơ, luân chuyển văn bản đến báo cáo thống kê — minh bạch và hiệu quả.",
    href: "/giai-phap/chinh-quyen-dia-phuong",
    tag: "Hành chính",
    highlights: ["Quản lý văn bản & hồ sơ điện tử", "Báo cáo thống kê tự động", "Tích hợp cổng dịch vụ công"],
    status: "live",
  },
  {
    icon: School,
    title: "Trường học",
    description: "Hệ thống quản lý giáo dục toàn diện — iClass LMS, lên kế hoạch bài giảng, điểm danh thông minh và kết nối phụ huynh.",
    href: "/giai-phap/truong-hoc",
    tag: "Giáo dục",
    highlights: ["iClass LMS & lên bài giảng", "Điểm danh & quản lý lớp", "Cổng thông tin phụ huynh"],
    status: "live",
  },
  {
    icon: Briefcase,
    title: "Doanh nghiệp",
    description: "Tự động hóa vận hành doanh nghiệp — kế toán chuẩn VAS, nhân sự, CRM và BI dashboard tất cả trên một nền tảng.",
    href: "/giai-phap/doanh-nghiep",
    tag: "Doanh nghiệp",
    highlights: ["Kế toán chuẩn VAS & Thông tư 200", "Quản lý nhân sự & lương", "CRM & chăm sóc khách hàng"],
    status: "live",
  },
  {
    icon: ShoppingBag,
    title: "Bán lẻ & eCommerce",
    description: "Quản lý chuỗi bán lẻ đa kênh — đồng bộ kho hàng, quản lý đơn hàng và phân tích doanh thu theo thời gian thực.",
    href: "/giai-phap/ban-le-ecommerce",
    tag: "Bán lẻ",
    highlights: ["Quản lý kho đa chi nhánh", "Đồng bộ sàn TMĐT", "Phân tích doanh thu real-time"],
    status: "live",
  },
  {
    icon: Wrench,
    title: "Xây dựng",
    description: "Quản lý dự án và công trình xây dựng — tiến độ, vật tư, nhân công và nghiệm thu được số hóa hoàn toàn.",
    href: "/giai-phap/xay-dung",
    tag: "Xây dựng",
    highlights: ["Quản lý tiến độ công trình", "Kiểm soát vật tư & chi phí", "Nghiệm thu & báo cáo số"],
    status: "live",
  },
  {
    icon: HeartHandshake,
    title: "Dịch vụ",
    description: "Nền tảng quản lý doanh nghiệp dịch vụ — đặt lịch, hợp đồng, hóa đơn và chăm sóc khách hàng tích hợp.",
    href: "/giai-phap/dich-vu",
    tag: "Dịch vụ",
    highlights: ["Đặt lịch & quản lý lịch hẹn", "Hợp đồng & hóa đơn số", "Đánh giá chất lượng dịch vụ"],
    status: "live",
  },
];

const benefits = [
  { icon: TrendingUp, title: "ROI nhanh", description: "Hoàn vốn đầu tư trung bình trong 3 tháng nhờ tiết kiệm chi phí vận hành." },
  { icon: Shield, title: "Tuân thủ pháp lý", description: "Đầy đủ chuẩn mực VAS, Thông tư 200 và các quy định mới nhất của Việt Nam." },
  { icon: Clock, title: "Triển khai nhanh", description: "Đi vào vận hành trong 48 giờ — không cần đội IT chuyên dụng." },
];

const GiaiPhap = () => {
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
              <span className="text-slate-600 dark:text-slate-400">Giải pháp</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-900 to-blue-900 dark:from-white dark:via-cyan-200 dark:to-blue-400">
              Giải pháp theo ngành
            </h1>

            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Mỗi ngành nghề có đặc thù riêng — chúng tôi thiết kế và tối ưu bộ giải pháp số phù hợp chính xác với quy trình vận hành thực tế của từng lĩnh vực.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link href="/contact">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold py-6 px-8 shadow-lg shadow-blue-500/10 cursor-pointer">
                  Nhận tư vấn theo ngành
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/he-sinh-thai/cho-ung-dung">
                <Button variant="outline" className="border border-slate-200 dark:border-slate-700 hover:border-blue-300 text-slate-600 dark:text-slate-300 rounded-xl font-bold py-6 px-8 cursor-pointer">
                  Xem tất cả ứng dụng
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Row */}
      <section className="py-14 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-1">{benefit.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{benefit.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-slate-50/40 dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
              <span>🏢 6 lĩnh vực chuyên biệt</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Chọn giải pháp phù hợp với ngành của bạn
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base max-w-2xl mx-auto">
              Từ hành chính công đến giáo dục, doanh nghiệp và bán lẻ — mỗi giải pháp đều được nghiên cứu sâu về quy trình thực tế của ngành.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((item, index) => {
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
                      Xem chi tiết
                      <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison / Why us */}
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
                <span>🎯 Tại sao chọn chúng tôi</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                Giải pháp May đo, không phải copy-paste
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                Không như các phần mềm ngoại nhập cồng kềnh, chúng tôi xây dựng từng giải pháp dựa trên nghiên cứu sâu về đặc thù vận hành của từng ngành tại Việt Nam — phù hợp với pháp lý, thói quen làm việc và quy mô thực tế.
              </p>
              <ul className="space-y-4">
                {[
                  "Chuẩn hóa theo pháp lý Việt Nam (VAS, Thông tư 200)",
                  "Giao diện tiếng Việt, phù hợp thói quen người dùng địa phương",
                  "Triển khai nhanh — không cần dự án CNTT phức tạp",
                  "Hỗ trợ kỹ thuật trực tiếp, không qua hệ thống ticket nước ngoài",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 font-semibold">
                    <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link href="/contact">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold py-6 px-8 shadow-lg shadow-blue-500/10 cursor-pointer">
                    Trao đổi với chuyên gia
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "6", label: "Ngành được hỗ trợ chuyên sâu", color: "blue" },
                { value: "200+", label: "Doanh nghiệp vừa & nhỏ", color: "emerald" },
                { value: "50+", label: "Trường học liên cấp", color: "purple" },
                { value: "4.9/5", label: "Đánh giá từ khách hàng", color: "amber" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="bg-white dark:bg-slate-900/40 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/60 shadow-sm text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="text-3xl font-black text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">{stat.label}</div>
                </motion.div>
              ))}
            </div>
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
              Chưa tìm thấy giải pháp phù hợp?
            </h2>
            <p className="text-base text-slate-400 max-w-2xl mx-auto">
              Đội ngũ kỹ sư giải pháp sẵn sàng thiết kế bộ ứng dụng may đo riêng cho đặc thù vận hành của tổ chức bạn.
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

export default GiaiPhap;
