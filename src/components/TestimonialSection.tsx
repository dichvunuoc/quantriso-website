"use client";
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Thị Mai',
    position: 'CFO',
    company: 'Minh Hoàng Manufacturing',
    content: 'Hệ thống tự động hóa đối soát hóa đơn VAT và máy tính lương giúp bộ phận Tài chính – Kế toán tiết kiệm 3 ngày làm việc mỗi tháng, loại bỏ hoàn toàn sai sót đối chiếu.',
    avatar: 'https://images.unsplash.com/photo-1591186542978-780dcaff2834?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5,
    tag: 'Tài chính – Kế toán',
  },
  {
    id: 2,
    name: 'Trần Mạnh Hùng',
    position: 'COO',
    company: 'Tech Retail Group',
    content: 'Trợ lý ảo AI Agent giải quyết tự động hơn 82% yêu cầu hỗ trợ của khách hàng trên Zalo OA, giảm thời gian phản hồi từ 15 phút xuống dưới 10 giây.',
    avatar: 'https://images.unsplash.com/photo-1720501827999-43d3fb5075f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5,
    tag: 'CSKH & AI Agent',
  },
  {
    id: 3,
    name: 'Lê Văn Đức',
    position: 'Hiệu trưởng',
    company: 'International Primary School',
    content: 'Giải pháp số hóa học liệu và sổ liên lạc điện tử iClass giúp nhà trường đồng bộ 100% giữa giáo viên, học sinh và phụ huynh một cách trực quan, bảo mật cao.',
    avatar: 'https://images.unsplash.com/photo-1736939711575-1b159278e051?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5,
    tag: 'Giáo dục số',
  },
];

const statsData = [
  { value: '1,000+', label: 'Tổ chức & Doanh nghiệp' },
  { value: '30+', label: 'Mini-app Tích hợp sẵn' },
  { value: '99.99%', label: 'SLA Thời gian hoạt động' },
  { value: '24/7', label: 'Hỗ trợ Kỹ thuật' },
];

const TestimonialSection = () => {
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
            Chứng thực thực tế
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            Được kiểm chứng bởi các nhà điều hành
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Hàng nghìn doanh nghiệp thuộc mọi quy mô tại Việt Nam đã chuyển đổi số thành công cùng Quản trị số.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              className="enterprise-card p-7 flex flex-col justify-between"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 px-2.5 py-1 rounded-full tracking-wider uppercase">
                    {t.tag}
                  </span>
                  <div className="flex gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm font-medium italic mb-6">
                  "{t.content}"
                </blockquote>
              </div>

              <div className="flex items-center gap-3 pt-5 border-t border-slate-100 dark:border-slate-800/60">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{t.name}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{t.position} · <span className="text-blue-600 dark:text-blue-400">{t.company}</span></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {statsData.map((stat, i) => (
            <div
              key={i}
              className="enterprise-card py-6 px-4 text-center border-t-2 border-t-blue-500/40"
            >
              <div className="text-2xl lg:text-3xl font-extrabold text-blue-600 dark:text-blue-400 mb-1">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
