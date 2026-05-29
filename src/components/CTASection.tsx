"use client";
import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Calendar, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <div className="container mx-auto px-4 my-16">
      <motion.section
        className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white shadow-2xl"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.03] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 py-20 px-6">
          <div className="text-center max-w-3xl mx-auto space-y-8">

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-blue-950/30 border border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-400 tracking-wider uppercase mx-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Khởi tạo tương lai số
              </div>

              <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                Sẵn sàng nâng tầm<br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-blue-400">Quản trị Doanh nghiệp Số?</span>
              </h2>

              <p className="text-base lg:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto font-medium">
                Đăng ký nhận lộ trình số hóa chi tiết và 14 ngày trải nghiệm đầy đủ 30+ mini-app nghiệp vụ hàng đầu — hoàn toàn miễn phí.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button className="w-full group bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/15">
                  <Calendar size={17} />
                  Đặt lịch tư vấn & Demo
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
              <Link href="/he-sinh-thai/cho-ung-dung" className="w-full sm:w-auto">
                <button className="w-full border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-3.5 rounded-xl text-sm font-bold hover:bg-slate-900/60 transition-all duration-300 cursor-pointer">
                  Dùng thử miễn phí
                </button>
              </Link>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-slate-400 text-xs font-semibold pt-6 border-t border-slate-800">
              {[
                'Không yêu cầu thẻ tín dụng',
                'Hỗ trợ chuyển đổi dữ liệu cũ',
                'Onboarding trực tiếp trong 48 giờ',
              ].map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0">
                    <Check size={9} className="text-blue-400" />
                  </div>
                  {label}
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-800 space-y-3">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                Được tin dùng bởi các doanh nghiệp dẫn đầu tại Việt Nam
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2 text-[11px] font-bold text-slate-600">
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
