"use client";
import { motion, easeInOut } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Calendar, Check } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeInOut } },
};

const CTASection = () => {
  return (
    <div className="container mx-auto px-4 my-16">
      <motion.section
        className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 relative overflow-hidden rounded-3xl border border-slate-800/80 shadow-2xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        {/* Background Grids and Ambient Lights */}
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.03] pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-8">
            
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-400 tracking-wider uppercase">
                <span>🚀 Khởi tạo tương lai số</span>
              </div>
              
              <h2 className="text-3xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
                Sẵn sàng nâng tầm <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500">
                  Quản trị Doanh nghiệp Số?
                </span>
              </h2>
              
              <p className="text-base lg:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
                Đăng ký nhận lộ trình số hóa chi tiết và 14 ngày trải nghiệm đầy đủ tính năng của 30+ mini-app nghiệp vụ hàng đầu.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
              <Link href="/contact" className="w-full sm:w-auto">
                <button className="w-full group bg-blue-600 text-white px-8 py-3.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/35 hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer">
                  <Calendar size={18} />
                  <span>Đặt lịch tư vấn & Demo</span>
                  <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>
              <Link href="/he-sinh-thai/cho-ung-dung" className="w-full sm:w-auto">
                <button className="w-full bg-slate-900 border border-slate-800 text-slate-300 px-8 py-3.5 rounded-xl text-sm font-bold hover:bg-slate-800 hover:text-white transition-all duration-300 cursor-pointer">
                  Dùng thử miễn phí
                </button>
              </Link>
            </div>

            {/* Local Conversion Trust Signals */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-slate-400 text-xs font-semibold pt-6 border-t border-slate-900">
              {[
                'Không yêu cầu thẻ tín dụng',
                'Hỗ trợ chuyển đổi dữ liệu cũ',
                'Onboarding trực tiếp trong 48 giờ',
              ].map((label) => (
                <div key={label} className="flex items-center space-x-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check size={10} />
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {/* Grayscale Trust Badges */}
            <div className="pt-8 border-t border-slate-900 space-y-4">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Được tin dùng bởi các doanh nghiệp dẫn đầu tại Việt Nam</p>
              <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 opacity-30 text-xs font-bold text-slate-400">
                <span>MINH HOANG GROUP</span>
                <span>TECH RETAIL GROUP</span>
                <span>IPS EDUCATION SYSTEM</span>
                <span>C+ OFFICE SPACE</span>
              </div>
            </div>

          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default CTASection;
