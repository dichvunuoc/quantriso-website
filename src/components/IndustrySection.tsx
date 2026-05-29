"use client";
import { motion, easeInOut } from 'motion/react';
import { Factory, ShoppingBag, Briefcase, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeInOut } },
};

const industries = [
  {
    id: 1,
    name: 'Sản xuất thông minh',
    icon: Factory,
    description: 'Chuyên biệt hóa quy trình quản trị xưởng sản xuất, theo dõi tiến độ đơn hàng thời gian thực và quản lý chuỗi cung ứng.',
    roi: 'Giảm 35% hao phí vật liệu',
    points: [
      'Đồng bộ hóa lệnh sản xuất tự động',
      'Giám sát IoT thiết bị & năng suất tổ đội',
      'Kiểm soát chất lượng bán thành phẩm'
    ],
    accent: 'border-blue-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500/50 shadow-[0_10px_35px_rgba(18,81,249,0.03)] hover:shadow-[0_20px_50px_rgba(18,81,249,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]'
  },
  {
    id: 2,
    name: 'Bán lẻ & E-commerce',
    icon: ShoppingBag,
    description: 'Giải pháp hợp nhất bán hàng đa kênh từ các chuỗi cửa hàng vật lý đến các sàn thương mại điện tử phổ biến tại Việt Nam.',
    roi: 'Đồng bộ tồn kho trong 1 giây',
    points: [
      'Kết nối API Shopee, Lazada, TikTok Shop',
      'Quản lý tập trung đơn hàng & đối soát',
      'Phân tích hành vi khách hàng mua lặp'
    ],
    accent: 'border-emerald-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500/50 shadow-[0_10px_35px_rgba(16,185,129,0.03)] hover:shadow-[0_20px_50px_rgba(16,185,129,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]'
  },
  {
    id: 3,
    name: 'Dịch vụ & Vận hành số',
    icon: Briefcase,
    description: 'Tối ưu hiệu suất làm việc của nhân sự văn phòng thông qua số hóa quy trình phê duyệt và ứng dụng Trợ lý ảo AI.',
    roi: 'Tự động hóa 80% CSKH & HR',
    points: [
      'Trợ lý AI trả lời chatbot nội bộ & Zalo',
      'Ký số & phê duyệt tài liệu trực tuyến',
      'Theo dõi chính xác SLA & KPI tự động'
    ],
    accent: 'border-purple-200 dark:border-slate-800 hover:border-purple-500 dark:hover:border-purple-500/50 shadow-[0_10px_35px_rgba(168,85,247,0.03)] hover:shadow-[0_20px_50px_rgba(168,85,247,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]'
  }
];

const IndustrySection = () => {
  return (
    <motion.section
      className="py-24 bg-gradient-to-b from-white to-[#eff4ff] dark:from-[#030712] dark:via-slate-900/60 dark:to-[#030712] relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-slate-950 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 tracking-wider uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>⚙ Giải pháp thực tiễn</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-slate-50 tracking-tight leading-tight">
            May đo theo đặc thù ngành nghề
          </h2>
          <p className="text-lg text-slate-700 dark:text-slate-350 max-w-2xl mx-auto font-medium">
            Không áp dụng chung một khuôn mẫu. Quản trị số thiết lập cấu hình giải pháp tối ưu cho từng lĩnh vực cốt lõi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.id}
                className={`group bg-white dark:bg-slate-900/80 rounded-3xl p-8 border ${industry.accent} transition-all duration-500 flex flex-col justify-between`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/50 dark:bg-blue-950/40 flex items-center justify-center text-blue-700 dark:text-blue-400 shadow-sm group-hover:bg-blue-600 group-hover:text-white border border-blue-100 dark:border-blue-900/30 transition-colors duration-300">
                      <Icon size={24} />
                    </div>
                    <span className="text-[10px] font-extrabold text-white bg-emerald-600 px-3.5 py-1.5 rounded-xl uppercase tracking-wider shadow-sm">
                      {industry.roi}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-950 dark:text-slate-100 mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {industry.name}
                  </h3>
                  
                  <p className="text-slate-700 dark:text-slate-350 text-sm leading-relaxed mb-6 font-medium">
                    {industry.description}
                  </p>

                  {/* Bullet Checklist */}
                  <div className="space-y-3.5 mb-8">
                    {industry.points.map((point, i) => (
                      <div key={i} className="flex items-start text-xs font-bold text-slate-800 dark:text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mr-2.5 mt-1.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/contact" className="block w-full">
                  <button className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-200 py-3 rounded-xl hover:bg-blue-600 hover:text-white dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all duration-300 font-bold text-xs flex items-center justify-center space-x-1 group/btn cursor-pointer shadow-sm">
                    <span>Tìm hiểu chi tiết giải pháp</span>
                    <ChevronRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default IndustrySection;
