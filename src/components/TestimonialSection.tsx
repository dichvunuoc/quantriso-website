"use client";
import { Star } from 'lucide-react';
import { motion, easeInOut } from 'motion/react';

const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Thị Mai',
    position: 'CFO, Minh Hoàng Manufacturing',
    company: 'Công ty TNHH Minh Hoàng',
    content:
      '“Hệ thống tự động hóa đối soát hóa đơn VAT và máy tính lương của Quản trị số giúp bộ phận Tài chính - Kế toán tiết kiệm đến 3 ngày làm việc mỗi tháng, đồng thời loại bỏ hoàn toàn các sai sót đối chiếu.”',
    avatar:
      'https://images.unsplash.com/photo-1591186542978-780dcaff2834?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
  {
    id: 2,
    name: 'Trần Mạnh Hùng',
    position: 'COO, Tech Retail Chain',
    company: 'Tech Retail Group',
    content:
      '“Trợ lý ảo AI Agent huấn luyện từ dữ liệu nội bộ đã giải quyết tự động hơn 82% yêu cầu hỗ trợ của khách hàng trên Zalo OA, giúp giảm thời gian phản hồi từ 15 phút xuống dưới 10 giây.”',
    avatar:
      'https://images.unsplash.com/photo-1720501827999-43d3fb5075f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
  {
    id: 3,
    name: 'Lê Văn Đức',
    position: 'Hiệu trưởng, Hệ thống liên cấp Quốc tế',
    company: 'International Primary School',
    content:
      '“Giải pháp số hóa học liệu và sổ liên lạc điện tử iClass giúp nhà trường đồng bộ kết nối 100% giữa giáo viên, học sinh và phụ huynh một cách trực quan, bảo mật cao.”',
    avatar:
      'https://images.unsplash.com/photo-1736939711575-1b159278e051?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeInOut },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.6, ease: easeInOut },
  }),
};
const starsVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: easeInOut } },
};
const statVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.1, duration: 0.5, ease: easeInOut } }),
};

const TestimonialSection = () => {
  return (
    <motion.section
      className="py-24 bg-gradient-to-b from-[#f5f8ff] via-white to-[#eff4ff] dark:from-[#030712] dark:via-slate-900/60 dark:to-[#030712] relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-slate-950 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 tracking-wider uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>🛡 Chứng thực thực tế</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-slate-50 tracking-tight leading-tight">
            Được kiểm chứng bởi các nhà điều hành
          </h2>
          <p className="text-lg text-slate-700 dark:text-slate-350 max-w-2xl mx-auto font-medium">
            Hàng nghìn doanh nghiệp thuộc mọi quy mô tại Việt Nam đã chuyển đổi số thành công vượt trội cùng Quản trị số.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="bg-white dark:bg-slate-900/80 rounded-3xl p-8 shadow-[0_10px_35px_rgba(18,81,249,0.02)] hover:shadow-[0_20px_50px_rgba(18,81,249,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/50 transition-all duration-500 flex flex-col justify-between"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -4 }}
            >
              <div>
                {/* Rating */}
                <motion.div className="flex mb-6" variants={starsVariants} initial="hidden" animate="visible">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-500 fill-yellow-500"
                    />
                  ))}
                </motion.div>
                {/* Content */}
                <blockquote className="text-slate-800 dark:text-slate-200 mb-8 leading-relaxed text-sm font-bold italic">
                  {testimonial.content}
                </blockquote>
              </div>
              
              {/* Author */}
              <div className="flex items-center pt-6 border-t border-slate-200 dark:border-slate-800">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full mr-3.5 object-cover border border-slate-300 dark:border-slate-700"
                />
                <div>
                  <div className="font-extrabold text-sm text-slate-950 dark:text-slate-100">
                    {testimonial.name}
                  </div>
                  <div className="text-[10px] font-bold text-slate-600 dark:text-slate-400 mt-0.5">
                    {testimonial.position}
                  </div>
                  <div className="text-[10px] text-blue-600 dark:text-blue-450 font-extrabold mt-0.5">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Real Metrics Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { value: '1,000+', label: 'Tổ chức & Doanh nghiệp' },
            { value: '30+', label: 'Mini-app Tích hợp sẵn' },
            { value: '99.99%', label: 'SLA Thời gian hoạt động' },
            { value: '24/7/365', label: 'Hỗ trợ Kỹ thuật Đồng hành' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="bg-white dark:bg-slate-900/80 border border-blue-100 dark:border-slate-800/80 shadow-[0_10px_35px_rgba(18,81,249,0.03)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.15)] hover:scale-[1.03] transition-all duration-300"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={statVariants}
            >
              <div className="text-2xl lg:text-3xl font-extrabold text-blue-700 dark:text-blue-400 mb-1">{stat.value}</div>
              <div className="text-[10px] lg:text-xs font-bold text-slate-600 dark:text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default TestimonialSection;
