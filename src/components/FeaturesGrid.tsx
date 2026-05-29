"use client";
import { motion } from 'motion/react';
import { Sparkles, Shield, Cpu, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const FeaturesGrid = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] glow-orb rounded-full pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Tại sao chọn chúng tôi
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            Khác biệt từ năng lực công nghệ lõi
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Giải quyết triệt để bài toán chuyển đổi số với hiệu năng cao nhất, tuân thủ pháp lý và tối ưu theo văn hóa doanh nghiệp Việt.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">

          <motion.div
            className="md:col-span-4 relative enterprise-card p-8 flex flex-col justify-between overflow-hidden card-accent-top"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 glow-orb rounded-full pointer-events-none opacity-30" />

            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
              <div className="w-full lg:w-1/2 space-y-5 order-2 lg:order-1">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600 border border-blue-100/50 dark:border-blue-900/40">
                  <Sparkles size={22} />
                </div>
                <div className="space-y-2.5">
                  <span className="inline-block text-[10px] uppercase tracking-wider font-extrabold text-white bg-blue-600 px-2.5 py-1 rounded-md">AI-Powered</span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    Trí tuệ nhân tạo QTS AI nội bộ
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                    Tích hợp mô hình ngôn ngữ lớn LLM được tinh chỉnh riêng cho tiếng Việt. Tự động hóa soạn thảo văn bản hành chính, đề xuất tài liệu kinh doanh và sáng tạo nội dung chỉ trong 10 giây.
                  </p>
                </div>
                <Link href="/he-sinh-thai/cho-ung-dung/20" className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 group/btn cursor-pointer">
                  Trải nghiệm trợ lý ảo AI
                  <ArrowRight size={15} className="ml-1.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="w-full lg:w-1/2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 p-5 rounded-xl order-1 lg:order-2 space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800/60 pb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  QTS AI Content Assistant
                </div>
                <div className="bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 p-3 rounded-lg text-xs space-y-1.5">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Prompt</div>
                  <div className="text-slate-500 dark:text-slate-400 font-medium italic">"Lập kế hoạch phân bổ chỉ tiêu doanh số năm 2026..."</div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 p-3 rounded-lg text-xs space-y-1.5">
                  <div className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">AI Response (1.2s)</div>
                  <div className="text-slate-700 dark:text-slate-200 font-semibold">✓ Đã tối ưu hạn mức doanh thu & chi phí theo Thông tư 200...</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-2 relative enterprise-card p-8 flex flex-col justify-between overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="space-y-5">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-600 border border-emerald-100 dark:border-emerald-900/40">
                <Shield size={22} />
              </div>
              <div className="space-y-2.5">
                <span className="inline-block text-[10px] uppercase tracking-wider font-extrabold text-white bg-emerald-600 px-2.5 py-1 rounded-md">Enterprise Guard</span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  Bảo mật tối đa tại Việt Nam
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                  Mã hóa đa lớp đầu cuối. Máy chủ Tier 3 trong nước, đáp ứng Nghị định 53/2022/NĐ-CP về an ninh mạng.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800/60 space-y-2">
              {['ISO 27001 Certified', 'Mã hóa End-to-End'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-2 relative enterprise-card p-8 flex flex-col justify-between overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="space-y-5">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center text-indigo-600 border border-indigo-100 dark:border-indigo-900/40">
                <Cpu size={22} />
              </div>
              <div className="space-y-2.5">
                <span className="inline-block text-[10px] uppercase tracking-wider font-extrabold text-white bg-indigo-600 px-2.5 py-1 rounded-md">Open API</span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  Đồng bộ & Kết nối ERP mở
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                  SDK và OpenAPI đầy đủ, đồng bộ 2 chiều với SAP, Oracle, Salesforce mà không gián đoạn vận hành.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-[10px] font-mono">
              <span className="border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-bold">ERP DATA</span>
              <span className="text-blue-600 font-bold text-sm">➔</span>
              <span className="border border-blue-200 dark:border-blue-800/40 px-2.5 py-1.5 rounded-lg bg-blue-600 text-white font-bold">QTS API</span>
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-4 relative enterprise-card p-8 flex flex-col justify-between overflow-hidden card-accent-top"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
              <div className="w-full lg:w-1/2 space-y-5 order-2 lg:order-1">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600 border border-blue-100/50 dark:border-blue-900/40">
                  <Zap size={22} />
                </div>
                <div className="space-y-2.5">
                  <span className="inline-block text-[10px] uppercase tracking-wider font-extrabold text-white bg-blue-600 px-2.5 py-1 rounded-md">Direct Support</span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    Kỹ sư đồng hành & Onboarding trong 48h
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                    Không dùng chatbot tự động. Đội kỹ sư tại Hà Nội, Đà Nẵng, TP.HCM hỗ trợ trực tiếp và thiết lập máy chủ miễn phí trong 48 giờ.
                  </p>
                </div>
                <Link href="/contact" className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 group/btn cursor-pointer">
                  Đặt lịch tư vấn chuyển giao
                  <ArrowRight size={15} className="ml-1.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="w-full lg:w-1/2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 p-5 rounded-xl order-1 lg:order-2 space-y-3">
                <div className="text-[11px] font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800/60 pb-2 flex justify-between items-center">
                  <span className="uppercase tracking-wider">Onboarding Roadmap</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold text-[10px] bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 px-2 py-0.5 rounded">Active</span>
                </div>
                {[
                  { step: '1', label: 'Khảo sát quy trình nghiệp vụ', time: 'Giờ 0', done: false },
                  { step: '2', label: 'Thiết lập Tenant & Phân quyền AI', time: 'Giờ 24', done: false },
                  { step: '✓', label: 'Bàn giao & Vận hành chính thức', time: 'Giờ 48', done: true },
                ].map((item) => (
                  <div
                    key={item.step}
                    className={`flex items-center gap-3 p-3 rounded-lg border text-xs ${
                      item.done
                        ? 'bg-emerald-600 border-emerald-500 text-white'
                        : 'bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/60 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold flex-shrink-0 ${
                      item.done ? 'bg-white text-emerald-700' : 'bg-slate-100 dark:bg-slate-800 text-blue-600'
                    }`}>
                      {item.step}
                    </span>
                    <span className="font-semibold flex-1">{item.label}</span>
                    <span className={`text-[10px] font-bold ${item.done ? 'text-emerald-100' : 'text-slate-400'}`}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
