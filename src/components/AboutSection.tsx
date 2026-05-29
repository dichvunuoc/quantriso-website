"use client";
import { motion } from 'motion/react';
import { Award, Star, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { value: '10+', label: 'Năm R&D', sub: 'Nghiên cứu chuyên sâu', color: 'text-blue-400', border: 'border-t-blue-500' },
  { value: '1,000+', label: 'Doanh nghiệp', sub: 'Tin dùng hàng ngày', color: 'text-emerald-400', border: 'border-t-emerald-500' },
  { value: '99.9%', label: 'SLA', sub: 'Cam kết uptime', color: 'text-violet-400', border: 'border-t-violet-500' },
];

const features = [
  'Đáp ứng chuẩn Chế độ Kế toán Doanh nghiệp (VAS & Thông tư 200)',
  'Mô hình ngôn ngữ lớn QTS AI được huấn luyện tiếng Việt chuyên sâu',
  'Dữ liệu lưu trữ bảo mật tại các máy chủ đặt trong nước',
  'Đội ngũ kỹ thuật hỗ trợ trực tiếp 24/7 qua Zalo/Telegram riêng',
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 bg-[#0D1526] relative overflow-hidden border-y border-[#1E2D4A]"
    >
      <div className="absolute inset-0 bg-grid-enterprise opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] glow-orb-sapphire rounded-full pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Content Column */}
          <div className="space-y-8">
            <div className="space-y-5">
              <motion.div
                className="section-label w-fit"
                initial={{ opacity: 0, y: -8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Về Quản trị số
              </motion.div>

              <motion.h2
                className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Đồng hành kiến tạo
                <span className="text-gradient-sapphire block lg:inline"> Doanh nghiệp số Việt</span>
              </motion.h2>

              <motion.p
                className="text-sm text-[#8BA3C7] leading-relaxed font-medium"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                Với hơn 10 năm nghiên cứu và phát triển, chúng tôi là nền tảng SaaS tiên phong được thiết kế chuẩn chỉnh theo hệ thống luật pháp, kế toán và văn hóa làm việc của Việt Nam.
              </motion.p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  className={`enterprise-card border-t-2 ${stat.border} p-5 text-center`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <div className={`text-xl lg:text-2xl font-extrabold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs font-bold text-white mt-0.5">{stat.label}</div>
                  <div className="text-[10px] text-[#4A6080] mt-0.5">{stat.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Feature List */}
            <div className="space-y-3.5">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.3 }}
                >
                  <div className="w-5 h-5 bg-blue-600/20 border border-blue-500/30 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                    <ShieldCheck size={11} className="text-blue-400" />
                  </div>
                  <p className="text-[#8BA3C7] text-sm font-medium leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#1E2D4A] shadow-2xl">
              <Image
                width={800}
                height={500}
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Về Quản trị số"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/60 via-transparent to-transparent" />
            </div>

            {/* Floating Badge — Top Right */}
            <motion.div
              className="absolute -top-5 -right-4 enterprise-card p-4 text-center"
              initial={{ opacity: 0, y: -12, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Award className="w-6 h-6 mb-1.5 mx-auto text-blue-400" />
              <div className="text-xs font-extrabold text-white">Top 10</div>
              <div className="text-[10px] text-[#4A6080] font-medium mt-0.5">SaaS Việt Nam</div>
            </motion.div>

            {/* Floating Badge — Bottom Left */}
            <motion.div
              className="absolute -bottom-5 -left-4 enterprise-card p-4 text-center"
              initial={{ opacity: 0, y: 12, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              <Star className="w-6 h-6 mb-1.5 mx-auto text-amber-400 fill-amber-400" />
              <div className="text-xs font-extrabold text-white">4.9 / 5</div>
              <div className="text-[10px] text-[#4A6080] font-medium mt-0.5">Doanh nghiệp hài lòng</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
