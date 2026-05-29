"use client";
import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import Link from 'next/link';

const rows = [
  { feature: "Thời gian triển khai", traditional: "3–6 tháng", quantriso: "48 giờ", win: true },
  { feature: "Chi phí setup ban đầu", traditional: "200–500 triệu đồng", quantriso: "0 đồng", win: true },
  { feature: "Tích hợp AI tiếng Việt", traditional: "Không có", quantriso: "Có — QTS AI LLM", win: true },
  { feature: "Dữ liệu lưu tại Việt Nam", traditional: "Không đảm bảo", quantriso: "100% máy chủ nội địa", win: true },
  { feature: "Chuẩn VAS & Thông tư 200", traditional: "Tùy chỉnh thêm phí", quantriso: "Tích hợp sẵn", win: true },
  { feature: "Hỗ trợ kỹ thuật", traditional: "Ticket queue, 5–10 ngày", quantriso: "Kỹ sư trực tiếp 24/7", win: true },
  { feature: "Cập nhật tính năng", traditional: "Theo gói, phí riêng", quantriso: "Tự động, miễn phí", win: true },
  { feature: "Tích hợp ERP/CRM khác", traditional: "Khó, tốn kém", quantriso: "OpenAPI & SDK đầy đủ", win: true },
];

const ComparisonTable = () => {
  return (
    <section className="py-24 bg-slate-50/40 dark:bg-slate-900/20 border-y border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-14 space-y-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            So sánh giải pháp
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Tại sao chọn Quản trị số?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base font-medium">
            So sánh trực tiếp với các giải pháp phần mềm truyền thống trên thị trường.
          </p>
        </motion.div>

        <motion.div
          className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800/60 shadow-sm bg-white dark:bg-slate-950"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="grid grid-cols-3 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800/60">
            <div className="p-5 text-[11px] font-bold tracking-widest uppercase text-slate-400">
              Tiêu chí
            </div>
            <div className="p-5 text-center border-l border-slate-100 dark:border-slate-800/60">
              <div className="text-[11px] font-bold tracking-widest uppercase text-slate-400 mb-1">Giải pháp truyền thống</div>
            </div>
            <div className="p-5 text-center border-l border-blue-100 dark:border-blue-800/40 bg-blue-50/50 dark:bg-blue-950/20 relative">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
              <div className="text-[11px] font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-1">Quản trị số</div>
            </div>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 border-b border-slate-100 dark:border-slate-800/60 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-900/30 ${
                i % 2 === 0 ? 'bg-white dark:bg-slate-950' : 'bg-slate-50/30 dark:bg-slate-900/20'
              }`}
            >
              <div className="p-4 lg:p-5 flex items-center">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{row.feature}</span>
              </div>
              <div className="p-4 lg:p-5 border-l border-slate-100 dark:border-slate-800/60 flex items-center justify-center gap-2">
                <X className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">{row.traditional}</span>
              </div>
              <div className="p-4 lg:p-5 border-l border-blue-100 dark:border-blue-800/30 bg-blue-50/30 dark:bg-blue-950/10 flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span className="text-sm text-slate-900 dark:text-slate-100 font-semibold">{row.quantriso}</span>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-3.5 rounded-xl text-white font-bold text-sm shadow-lg shadow-blue-500/10 transition-colors"
          >
            Bắt đầu 14 ngày miễn phí
          </Link>
          <p className="text-slate-400 text-xs mt-3">Không yêu cầu thẻ tín dụng • Hỗ trợ onboarding trực tiếp</p>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonTable;
