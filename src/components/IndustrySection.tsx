"use client";
import { motion } from 'motion/react';
import { Factory, ShoppingBag, Briefcase, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const industries = [
  {
    id: 1,
    name: 'Sản xuất thông minh',
    icon: Factory,
    description: 'Quản trị xưởng sản xuất, theo dõi tiến độ đơn hàng thời gian thực và quản lý chuỗi cung ứng toàn diện.',
    roi: 'Giảm 35% hao phí vật liệu',
    roiColor: 'text-blue-400 bg-blue-950/50 border-blue-800/50',
    accentTop: 'border-t-blue-500',
    iconBg: 'bg-blue-950/50 border-blue-900/40 text-blue-400',
    points: [
      'Đồng bộ hóa lệnh sản xuất tự động',
      'Giám sát IoT thiết bị & năng suất tổ đội',
      'Kiểm soát chất lượng bán thành phẩm',
    ],
  },
  {
    id: 2,
    name: 'Bán lẻ & E-commerce',
    icon: ShoppingBag,
    description: 'Giải pháp hợp nhất bán hàng đa kênh từ chuỗi cửa hàng vật lý đến sàn thương mại điện tử phổ biến tại Việt Nam.',
    roi: 'Đồng bộ tồn kho trong 1 giây',
    roiColor: 'text-emerald-400 bg-emerald-950/50 border-emerald-800/50',
    accentTop: 'border-t-emerald-500',
    iconBg: 'bg-emerald-950/50 border-emerald-900/40 text-emerald-400',
    points: [
      'Kết nối API Shopee, Lazada, TikTok Shop',
      'Quản lý tập trung đơn hàng & đối soát',
      'Phân tích hành vi khách hàng mua lặp',
    ],
  },
  {
    id: 3,
    name: 'Dịch vụ & Vận hành số',
    icon: Briefcase,
    description: 'Tối ưu hiệu suất nhân sự văn phòng qua số hóa quy trình phê duyệt và ứng dụng Trợ lý ảo AI tiếng Việt.',
    roi: 'Tự động hóa 80% CSKH & HR',
    roiColor: 'text-violet-400 bg-violet-950/50 border-violet-800/50',
    accentTop: 'border-t-violet-500',
    iconBg: 'bg-violet-950/50 border-violet-900/40 text-violet-400',
    points: [
      'Trợ lý AI trả lời chatbot nội bộ & Zalo',
      'Ký số & phê duyệt tài liệu trực tuyến',
      'Theo dõi chính xác SLA & KPI tự động',
    ],
  },
];

const IndustrySection = () => {
  return (
    <section className="py-24 bg-[#0A0F1E] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-enterprise opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-14 space-y-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Giải pháp thực tiễn
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
            May đo theo đặc thù ngành nghề
          </h2>
          <p className="text-base text-[#8BA3C7] max-w-2xl mx-auto font-medium">
            Không áp dụng chung một khuôn mẫu. Quản trị số cấu hình tối ưu cho từng lĩnh vực cốt lõi.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.id}
                className={`group relative enterprise-card border-t-2 ${industry.accentTop} flex flex-col justify-between p-8`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div>
                  {/* Icon & ROI */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${industry.iconBg} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={22} />
                    </div>
                    <span className={`text-[10px] font-extrabold px-3 py-1.5 rounded-lg border ${industry.roiColor}`}>
                      {industry.roi}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white mb-3 group-hover:text-blue-400 transition-colors duration-200">
                    {industry.name}
                  </h3>

                  <p className="text-[#8BA3C7] text-sm leading-relaxed mb-6 font-medium">
                    {industry.description}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-3 mb-8">
                    {industry.points.map((point, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs font-semibold text-[#8BA3C7]">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                        {point}
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/contact" className="block">
                  <button className="w-full border border-[#1E2D4A] text-[#8BA3C7] py-3 rounded-xl hover:btn-enterprise hover:text-white hover:border-transparent transition-all duration-300 font-bold text-xs flex items-center justify-center gap-1.5 group/btn cursor-pointer">
                    Tìm hiểu chi tiết
                    <ChevronRight size={13} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustrySection;
