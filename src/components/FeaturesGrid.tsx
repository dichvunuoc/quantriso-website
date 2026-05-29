"use client";
import { easeInOut, motion } from 'motion/react';
import { Sparkles, Shield, Cpu, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeInOut },
  },
};

const FeaturesGrid = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#f0f4ff] via-white to-[#f5f8ff] dark:from-[#030712] dark:via-slate-900/60 dark:to-[#030712] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-orb-cyan opacity-[0.25] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-20 space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="inline-flex items-center space-x-2 bg-slate-950 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 tracking-wider uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>🚀 Tại sao chọn chúng tôi</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-slate-50 tracking-tight leading-tight">
            Khác biệt từ năng lực công nghệ lõi
          </h2>
          <p className="text-lg text-slate-700 dark:text-slate-350 max-w-2xl mx-auto font-medium">
            Giải quyết triệt để bài toán chuyển đổi số với hiệu năng cao nhất, tuân thủ pháp lý và tối ưu theo văn hóa doanh nghiệp Việt.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
          {/* Card 1: AI Integration (Large Horizontal - Span 4) */}
          <motion.div
            className="md:col-span-4 group relative bg-white dark:bg-slate-900/80 rounded-3xl p-8 border border-slate-200 dark:border-slate-800/80 hover:border-blue-400 dark:hover:border-blue-500/50 shadow-[0_10px_35px_rgba(18,81,249,0.03)] hover:shadow-[0_20px_50px_rgba(18,81,249,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
              {/* Graphic Left */}
              <div className="w-full lg:w-1/2 space-y-6 order-2 lg:order-1">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-900/30">
                  <Sparkles size={24} />
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-white bg-blue-600 px-2.5 py-1 rounded-md shadow-sm">AI-Powered</span>
                  <h3 className="text-2xl font-extrabold text-slate-950 dark:text-slate-50">
                    Trí tuệ nhân tạo QTS AI nội bộ
                  </h3>
                  <p className="text-slate-700 dark:text-slate-350 text-sm leading-relaxed font-medium">
                    Tích hợp mô hình ngôn ngữ lớn LLM được tinh chỉnh tối ưu riêng cho tiếng Việt. Tự động hóa việc soạn thảo văn bản hành chính, đề xuất tài liệu kinh doanh và sáng tạo nội dung truyền thông đa kênh chỉ trong 10 giây.
                  </p>
                </div>
                <div className="pt-2">
                  <Link href="/he-sinh-thai/cho-ung-dung/20" className="inline-flex items-center text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group/btn cursor-pointer">
                    Trải nghiệm trợ lý ảo AI
                    <ArrowRight size={16} className="ml-1.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Graphic Right Mockup */}
              <div className="w-full lg:w-1/2 bg-blue-50/20 dark:bg-slate-950/40 border border-blue-100 dark:border-slate-800/60 p-5 rounded-2xl order-1 lg:order-2 space-y-4 shadow-inner">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 dark:text-slate-400 border-b border-blue-100/60 dark:border-slate-800/60 pb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span>QTS AI Content Assistant</span>
                </div>
                <div className="bg-white dark:bg-slate-900/80 p-3 rounded-xl border border-blue-100 dark:border-slate-800/60 shadow-sm text-xs space-y-1.5">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-extrabold uppercase">Prompt</div>
                  <div className="text-slate-900 dark:text-slate-200 font-semibold italic">"Lập kế hoạch phân bổ chỉ tiêu doanh số năm 2026..."</div>
                </div>
                <div className="bg-blue-600/10 dark:bg-blue-950/30 p-3 rounded-xl border border-blue-500/30 dark:border-blue-800/40 text-xs space-y-1.5">
                  <div className="text-[10px] text-blue-600 dark:text-blue-400 font-extrabold uppercase">AI Response (1.2s)</div>
                  <div className="text-slate-950 dark:text-slate-300 font-bold">✓ Đã tối ưu hạn mức doanh thu & chi phí theo Thông tư 200...</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Security (Compact Vertical - Span 2) */}
          <motion.div
            className="md:col-span-2 group relative bg-white dark:bg-slate-900/80 rounded-3xl p-8 border border-slate-200 dark:border-slate-800/80 hover:border-emerald-400 dark:hover:border-emerald-500/50 shadow-[0_10px_35px_rgba(15,23,42,0.02)] hover:shadow-[0_20px_50px_rgba(16,185,129,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-emerald-900/30">
                <Shield size={24} />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow-sm">Enterprise Guard</span>
                <h3 className="text-xl font-extrabold text-slate-950 dark:text-slate-50">
                  Bảo mật tối đa tại Việt Nam
                </h3>
                <p className="text-slate-700 dark:text-slate-350 text-sm leading-relaxed font-medium">
                  Mã hóa đa lớp đầu cuối. Máy chủ vật lý và cơ sở dữ liệu được đặt hoàn toàn tại các trung tâm dữ liệu chuẩn Tier 3 trong nước, đáp ứng tuyệt đối Nghị định 53/2022/NĐ-CP về an ninh mạng.
                </p>
              </div>
            </div>
            
            {/* Visual Checklist */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 space-y-2 text-xs font-bold text-slate-700 dark:text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
                <span>ISO 27001 Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
                <span>Mã hóa End-to-End</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Seamless Integration (Compact Vertical - Span 2) */}
          <motion.div
            className="md:col-span-2 group relative bg-white dark:bg-slate-900/80 rounded-3xl p-8 border border-slate-200 dark:border-slate-800/80 hover:border-indigo-400 dark:hover:border-indigo-500/50 shadow-[0_10px_35px_rgba(15,23,42,0.02)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100 dark:border-indigo-900/30">
                <Cpu size={24} />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-white bg-indigo-600 px-2.5 py-1 rounded-md shadow-sm">Open API</span>
                <h3 className="text-xl font-extrabold text-slate-950 dark:text-slate-50">
                  Đồng bộ & Kết nối ERP mở
                </h3>
                <p className="text-slate-700 dark:text-slate-350 text-sm leading-relaxed font-medium">
                  Cung cấp hệ thống SDK và OpenAPI đầy đủ, giúp đồng bộ hóa dữ liệu 2 chiều mượt mà với các hệ thống ERP, CRM ngoại nhập như SAP, Oracle, Salesforce mà không gây gián đoạn vận hành.
                </p>
              </div>
            </div>

            {/* Visual SDK Flow */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[10px] font-mono">
              <span className="border border-slate-300 dark:border-slate-800 px-2 py-1 rounded bg-slate-100 dark:bg-slate-850 text-slate-800 dark:text-slate-200 font-extrabold shadow-sm">ERP DATA</span>
              <span className="text-blue-600 dark:text-blue-400 font-extrabold text-xs">➔</span>
              <span className="border border-blue-300 dark:border-blue-900 px-2 py-1 rounded bg-blue-600 text-white font-extrabold shadow-sm">QTS API</span>
            </div>
          </motion.div>

          {/* Card 4: Support & Launch (Large Horizontal - Span 4) */}
          <motion.div
            className="md:col-span-4 group relative bg-white dark:bg-slate-900/80 rounded-3xl p-8 border border-slate-200 dark:border-slate-800/80 hover:border-blue-400 dark:hover:border-blue-500/50 shadow-[0_10px_35px_rgba(18,81,249,0.03)] hover:shadow-[0_20px_50px_rgba(18,81,249,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
              {/* Content Left */}
              <div className="w-full lg:w-1/2 space-y-6 order-2 lg:order-1">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-900/30">
                  <Zap size={24} />
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-white bg-blue-600 px-2.5 py-1 rounded-md shadow-sm">Direct Support</span>
                  <h3 className="text-2xl font-extrabold text-slate-950 dark:text-slate-50">
                    Kỹ sư đồng hành & Onboarding trong 48h
                  </h3>
                  <p className="text-slate-700 dark:text-slate-350 text-sm leading-relaxed font-medium">
                    Không sử dụng chatbot tự động vô danh. Đội ngũ kỹ sư tại Hà Nội, Đà Nẵng và TP. HCM hỗ trợ trực tiếp, thiết lập máy chủ riêng và hỗ trợ di chuyển cơ sở dữ liệu cũ hoàn toàn miễn phí trong 48 giờ làm việc.
                  </p>
                </div>
                <div className="pt-2">
                  <Link href="/contact" className="inline-flex items-center text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group/btn cursor-pointer">
                    Đặt lịch tư vấn chuyển giao
                    <ArrowRight size={16} className="ml-1.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Graphic Right Mockup */}
              <div className="w-full lg:w-1/2 bg-blue-50/20 dark:bg-slate-950/40 border border-blue-100 dark:border-slate-800/60 p-6 rounded-2xl order-1 lg:order-2 space-y-4">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 border-b border-blue-100/60 dark:border-slate-800/60 pb-2 flex justify-between">
                  <span>ONBOARDING ROADMAP</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">Active</span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-3 text-xs bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-2.5 rounded-lg shadow-sm">
                    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-extrabold flex items-center justify-center text-[10px]">1</span>
                    <span className="text-slate-800 dark:text-slate-200 font-bold">Khảo sát quy trình nghiệp vụ (Giờ 0)</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-2.5 rounded-lg shadow-sm">
                    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-extrabold flex items-center justify-center text-[10px]">2</span>
                    <span className="text-slate-800 dark:text-slate-200 font-bold">Thiết lập Tenant & Phân quyền AI (Giờ 24)</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs bg-emerald-600 border border-emerald-500 text-white p-2.5 rounded-lg shadow-md shadow-emerald-500/10">
                    <span className="w-5 h-5 rounded-full bg-white text-emerald-700 font-extrabold flex items-center justify-center text-[10px]">✓</span>
                    <span className="font-extrabold">Bàn giao & Vận hành chính thức (Giờ 48)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
