"use client";
import { motion, easeInOut } from 'framer-motion';
import Link from 'next/link';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({ opacity: 1, transition: { duration: 0.6, delay: i * 0.15, ease: easeInOut } }),
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: easeInOut } },
};

const CTASection = () => {
  return (
    <motion.section
      className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
    >
      {/* Background Pattern */}
      <motion.div className="absolute inset-0 bg-black/20" variants={fadeIn} initial="hidden" animate="visible" />
      <motion.div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='40' cy='40' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} variants={fadeIn} initial="hidden" animate="visible" />
      {/* Floating shapes */}
      <motion.div className="absolute top-20 left-20 w-32 h-32 bg-blue-600/20 rounded-full blur-xl" variants={scaleIn} initial="hidden" animate="visible" />
      <motion.div className="absolute bottom-20 right-20 w-48 h-48 bg-indigo-600/20 rounded-full blur-xl" variants={scaleIn} initial="hidden" animate="visible" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div className="text-center max-w-4xl mx-auto space-y-8" variants={fadeIn} initial="hidden" animate="visible">
          <motion.div className="space-y-6" variants={fadeIn} initial="hidden" animate="visible">
            <motion.div className="inline-flex items-center bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20" variants={scaleIn} initial="hidden" animate="visible">
              🚀 Sẵn sàng khởi đầu?
            </motion.div>
            <motion.h2 className="text-4xl md:text-5xl font-bold text-white leading-tight" variants={fadeIn} initial="hidden" animate="visible">
              Bắt đầu hành trình chuyển đổi số
              <span className="block text-blue-300">cùng Quản trị số</span>
            </motion.h2>
            <motion.p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto" variants={fadeIn} initial="hidden" animate="visible">
              Hãy để chúng tôi đồng hành cùng doanh nghiệp của bạn trong việc xây dựng nền tảng quản trị hiện đại, 
              tối ưu quy trình và thúc đẩy tăng trưởng bền vững.
            </motion.p>
          </motion.div>
          {/* CTA Buttons */}
          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center items-center" variants={fadeIn} initial="hidden" animate="visible">
            <Link href={"/he-sinh-thai/cho-ung-dung"}>
              <motion.button className="group bg-white text-blue-600 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center space-x-2" variants={scaleIn} initial="hidden" animate="visible">
                <span>Khởi hành ngay</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.button>
            </Link>
            <Link href={"/contact"}>
              <motion.button className="bg-transparent border-2 border-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:scale-105" variants={scaleIn} initial="hidden" animate="visible">
                Đặt lịch tư vấn
              </motion.button>
            </Link>
          </motion.div>
          {/* Trust indicators */}
          <motion.div className="flex flex-wrap justify-center items-center gap-8 text-blue-100 pt-8" variants={fadeIn} initial="hidden" animate="visible">
            {[
              { label: 'Công nghệ quản trị hiện đại' },
              { label: 'Bảo mật tuyệt đối' },
              { label: 'Hỗ trợ 24/7' },
              { label: 'Tích hợp Trí tuệ Nhân tạo' },
            ].map((item, i) => (
              <motion.div key={item.label} className="flex items-center space-x-2" variants={scaleIn} initial="hidden" animate="visible" custom={i}>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-medium">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
          {/* Customer logos */}
          <motion.div className="pt-12 border-t border-white/20" variants={fadeIn} initial="hidden" animate="visible">
            <p className="text-blue-200 text-sm mb-6">Được tin tưởng bởi hơn 1000+ doanh nghiệp hàng đầu</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              {[1,2,3,4].map(i => (
                <motion.div key={i} className="w-24 h-12 bg-white/20 rounded-lg" variants={scaleIn} initial="hidden" animate="visible" custom={i} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CTASection;
