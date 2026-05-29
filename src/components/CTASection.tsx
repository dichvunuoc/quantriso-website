"use client";
import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Calendar, Check } from 'lucide-react';

const CTASection = () => {
  return (
    <div className="container mx-auto px-4 my-16">
      <motion.section
        className="relative overflow-hidden rounded-2xl border border-[#1E2D4A] bg-[#0D1526] shadow-2xl"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-grid-enterprise opacity-60 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-80 h-80 glow-orb-sapphire rounded-full pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 glow-orb-cyan-v2 rounded-full pointer-events-none" />
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

        <div className="relative z-10 py-20 px-6">
          <div className="text-center max-w-3xl mx-auto space-y-8">

            <div className="space-y-4">
              <div className="section-label mx-auto w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Khởi tạo tương lai số
              </div>

              <h2 className="text-3xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
                Sẵn sàng nâng tầm<br />
                <span className="text-gradient-sapphire">Quản trị Doanh nghiệp Số?</span>
              </h2>

              <p className="text-base lg:text-lg text-[#8BA3C7] leading-relaxed max-w-2xl mx-auto font-medium">
                Đăng ký nhận lộ trình số hóa chi tiết và 14 ngày trải nghiệm đầy đủ 30+ mini-app nghiệp vụ hàng đầu — hoàn toàn miễn phí.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact" className="w-full sm:w-auto">
                <button className="w-full group btn-enterprise text-white px-8 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer">
                  <Calendar size={17} />
                  Đặt lịch tư vấn & Demo
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>
              <Link href="/he-sinh-thai/cho-ung-dung" className="w-full sm:w-auto">
                <button className="w-full border border-[#1E2D4A] hover:border-[#2E4A7A] text-[#8BA3C7] hover:text-white px-8 py-3.5 rounded-xl text-sm font-bold hover:bg-[#1E2D4A]/50 transition-all duration-300 cursor-pointer">
                  Dùng thử miễn phí
                </button>
              </Link>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-[#4A6080] text-xs font-semibold pt-6 border-t border-[#1E2D4A]">
              {[
                'Không yêu cầu thẻ tín dụng',
                'Hỗ trợ chuyển đổi dữ liệu cũ',
                'Onboarding trực tiếp trong 48 giờ',
              ].map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-emerald-950/60 border border-emerald-800/40 flex items-center justify-center shrink-0">
                    <Check size={9} className="text-emerald-400" />
                  </div>
                  {label}
                </div>
              ))}
            </div>

            {/* Client names */}
            <div className="pt-6 border-t border-[#1E2D4A] space-y-3">
              <p className="text-[#4A6080] text-[10px] font-bold uppercase tracking-widest">
                Được tin dùng bởi các doanh nghiệp dẫn đầu tại Việt Nam
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2 text-[11px] font-bold text-[#2E4A7A]">
                <span>MINH HOÀNG GROUP</span>
                <span>TECH RETAIL GROUP</span>
                <span>IPS EDUCATION</span>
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
