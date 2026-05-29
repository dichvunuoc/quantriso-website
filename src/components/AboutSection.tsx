"use client";
import { motion, easeInOut } from 'motion/react';
import { Award, Star as LucideStar, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
        
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeInOut } },
};

const badgeVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.8 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: easeInOut } },
};
const headingVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easeInOut, delay: 0.1 } },
};
const statVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.12, duration: 0.4, ease: easeInOut } }),
};
const featureVariants = {
  hidden: { opacity: 0, x: 10 },
  visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.09, duration: 0.3, ease: easeInOut } }),
};
const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: easeInOut } },
};
const floatVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: 0.2 + i * 0.15, duration: 0.5, ease: easeInOut } }),
};

const AboutSection = () => {
  return (
    <motion.section
      id="about"
      className="py-24 bg-gradient-to-b from-[#eff4ff] via-white to-[#f4f8ff] dark:from-[#030712] dark:via-slate-900/60 dark:to-[#030712] border-b border-blue-100 dark:border-slate-850 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
    >
      {/* Background Ambience */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] glow-orb opacity-[0.25] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Column */}
          <div className="space-y-8">
            <div className="space-y-6">
              <motion.div className="inline-flex items-center space-x-2 bg-slate-950 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 tracking-wider uppercase shadow-sm" variants={badgeVariants} initial="hidden" animate="visible">
                <span>💡 Về Quản trị số</span>
              </motion.div>
              <motion.h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-slate-50 tracking-tight leading-tight" variants={headingVariants} initial="hidden" animate="visible">
                Đồng hành kiến tạo
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 block lg:inline"> Doanh nghiệp số Việt</span>
              </motion.h2>
              <p className="text-base text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
                Với hơn 10 năm kinh nghiệm nghiên cứu và phát triển giải pháp quản trị doanh nghiệp, chúng tôi tự hào là nền tảng SaaS tiên phong được thiết kế may đo chuẩn chỉnh theo hệ thống luật pháp, kế toán và văn hóa làm việc của Việt Nam.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '10+ Năm', label: 'R&D & Đồng hành', color: 'text-blue-700 dark:text-blue-400', bg: 'from-blue-100/60 to-indigo-100/40 border-blue-200 dark:from-blue-950/40 dark:to-indigo-950/20 dark:border-blue-900/40' },
                { value: '1000+', label: 'Doanh nghiệp tin dùng', color: 'text-emerald-700 dark:text-emerald-400', bg: 'from-emerald-100/60 to-teal-100/40 border-emerald-200 dark:from-emerald-950/40 dark:to-teal-950/20 dark:border-emerald-900/40' },
                { value: '99.9%', label: 'SLA Cam kết hoạt động', color: 'text-purple-700 dark:text-purple-400', bg: 'from-purple-100/60 to-violet-100/40 border-purple-200 dark:from-purple-950/40 dark:to-violet-950/20 dark:border-purple-900/40' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className={`text-center p-4 bg-gradient-to-br ${stat.bg} border rounded-2xl shadow-sm hover:scale-[1.03] transition-transform duration-300`}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={statVariants}
                >
                  <div className={`text-xl lg:text-2xl font-extrabold ${stat.color}`}>{stat.value}</div>
                  <div className="text-[10px] lg:text-xs font-bold text-slate-600 dark:text-slate-400 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4">
              <p className="text-slate-700 dark:text-slate-350 leading-relaxed text-sm lg:text-base font-medium">
                Quản trị số loại bỏ rào cản chuyển đổi số bằng cách cung cấp các mini-app có khả năng tích hợp linh hoạt, cài đặt tức thì và đáp ứng hoàn hảo các yêu cầu đặc thù của doanh nghiệp Việt Nam.
              </p>
              
              {/* Features list */}
              <div className="space-y-3.5">
                {[
                  'Đáp ứng chuẩn Chế độ Kế toán Doanh nghiệp (VAS & Thông tư 200)',
                  'Mô hình ngôn ngữ lớn QTS AI được huấn luyện tiếng Việt chuyên sâu',
                  'Dữ liệu được lưu trữ tuyệt đối bảo mật tại các máy chủ đặt trong nước',
                  'Đội ngũ chuyên gia kỹ thuật hỗ trợ trực tiếp 24/7 qua Zalo/Telegram riêng'
                ].map((item, index) => (
                  <motion.div key={index} className="flex items-start space-x-3" custom={index} initial="hidden" animate="visible" variants={featureVariants}>
                    <div className="w-5 h-5 bg-blue-600 border border-blue-600 rounded-full flex items-center justify-center mt-0.5 text-white shrink-0 shadow-sm">
                      <ShieldCheck size={12} />
                    </div>
                    <p className="text-slate-900 dark:text-slate-200 text-sm font-bold">{item}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Image Column */}
          <motion.div className="relative" variants={imageVariants} initial="hidden" animate="visible">
            <div className="relative">
              {/* Main image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-800/50">
                <Image 
                  width={800}
                  height={500}
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Về Quản trị số"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              
              {/* Floating elements */}
              <motion.div className="absolute -top-6 -right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800" custom={0} variants={floatVariants} initial="hidden" animate="visible">
                <div className="text-center">
                  <Award className="w-6 h-6 mb-2 mx-auto text-blue-600 dark:text-blue-400" />
                  <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100">Top 10</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">SaaS Việt Nam</div>
                </div>
              </motion.div>
              <motion.div className="absolute -bottom-6 -left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800" custom={1} variants={floatVariants} initial="hidden" animate="visible">
                <div className="text-center">
                  <LucideStar className="w-6 h-6 mb-2 mx-auto text-yellow-500 fill-yellow-500" />
                  <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100">4.9 / 5</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">Doanh nghiệp hài lòng</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
