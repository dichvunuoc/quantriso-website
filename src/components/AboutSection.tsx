"use client";
import { motion, easeInOut } from 'motion/react';
import { Award, Star as LucideStar } from 'lucide-react';
import Image from 'next/image';
        
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
};

const badgeVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.8 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: easeInOut } },
};
const headingVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easeInOut, delay: 0.1 } },
};
const statVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.12, duration: 0.4, ease: easeInOut } }),
};
const featureVariants = {
  hidden: { opacity: 0, x: 10 },
  visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.09, duration: 0.3, ease: easeInOut } }),
};
const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: easeInOut } },
};
const floatVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: 0.2 + i * 0.15, duration: 0.5, ease: easeInOut } }),
};

const AboutSection = () => {
  return (
    <motion.section
      id="about"
      className="py-20 bg-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Column */}
          <div className="space-y-8">
            <div className="space-y-6">
              <motion.div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium" variants={badgeVariants} initial="hidden" animate="visible">
                💡 Về Quản trị số
              </motion.div>
              <motion.h2 className="text-4xl font-bold text-gray-900 leading-tight" variants={headingVariants} initial="hidden" animate="visible">
                Đồng hành cùng doanh nghiệp Việt trong hành trình 
                <span className="text-blue-600"> chuyển đổi số</span>
              </motion.h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Với hơn 10 năm kinh nghiệm trong lĩnh vực công nghệ và quản trị doanh nghiệp, 
                chúng tôi hiểu rõ những thách thức mà các doanh nghiệp Việt Nam phải đối mặt 
                trong quá trình hiện đại hóa.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '10+', label: 'Năm kinh nghiệm', color: 'text-blue-600', bg: 'from-blue-50 to-indigo-50' },
                { value: '1000+', label: 'Doanh nghiệp tin tưởng', color: 'text-green-600', bg: 'from-green-50 to-emerald-50' },
                { value: '24/7', label: 'Hỗ trợ không ngừng', color: 'text-purple-600', bg: 'from-purple-50 to-violet-50' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className={`text-center p-4 bg-gradient-to-br ${stat.bg} rounded-2xl`}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={statVariants}
                >
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Quản trị số được xây dựng với tầm nhìn trở thành nền tảng quản trị doanh nghiệp 
                hàng đầu, giúp các doanh nghiệp tối ưu hóa quy trình, nâng cao hiệu quả và 
                phát triển bền vững trong thời đại công nghệ 4.0.
              </p>
              
              {/* Features list */}
              <div className="space-y-3">
                {[
                  'Giải pháp được thiết kế riêng cho thị trường Việt Nam',
                  'Tích hợp AI và công nghệ tiên tiến nhất',
                  'Hỗ trợ đa ngôn ngữ và đa múi giờ',
                  'Tuân thủ các quy định pháp lý trong nước'
                ].map((item, index) => (
                  <motion.div key={index} className="flex items-start space-x-3" custom={index} initial="hidden" animate="visible" variants={featureVariants}>
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-600">{item}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Image Column */}
          <motion.div className="relative" variants={imageVariants} initial="hidden" animate="visible">
            <div className="relative">
              {/* Main image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  width={1200}
                  height={800}
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Về Quản trị số"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              
              {/* Floating elements */}
              <motion.div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100" custom={0} variants={floatVariants} initial="hidden" animate="visible">
                <div className="text-center">
                  <Award className="w-6 h-6 mb-2 mx-auto text-blue-600" />
                  <div className="text-sm font-semibold text-gray-900">Top 10</div>
                  <div className="text-xs text-gray-600">SaaS Việt Nam</div>
                </div>
              </motion.div>
              <motion.div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100" custom={1} variants={floatVariants} initial="hidden" animate="visible">
                <div className="text-center">
                  <LucideStar className="w-6 h-6 mb-2 mx-auto text-yellow-500" />
                  <div className="text-sm font-semibold text-gray-900">4.9/5</div>
                  <div className="text-xs text-gray-600">Đánh giá khách hàng</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
