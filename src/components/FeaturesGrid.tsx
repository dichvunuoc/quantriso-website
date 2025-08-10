"use client";
import { motion, easeInOut, AnimatePresence } from 'motion/react';
import Image from 'next/image';

const features = [
	{
		id: 1,
		image:
			'https://images.unsplash.com/photo-1737644467636-6b0053476bb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Công nghệ AI tiên tiến',
		description:
			'Ứng dụng trí tuệ nhân tạo để tối ưu hóa quy trình làm việc, dự đoán xu hướng và nâng cao hiệu suất doanh nghiệp một cách thông minh.',
		highlight: 'AI-Powered',
	},
	{
		id: 2,
		image:
			'https://images.unsplash.com/photo-1667984390535-6d03cff0b11a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Bảo mật tuyệt đối',
		description:
			'Hệ thống bảo mật đa lớp với mã hóa end-to-end, đảm bảo an toàn tuyệt đối cho dữ liệu doanh nghiệp và tuân thủ các tiêu chuẩn quốc tế.',
		highlight: 'Enterprise Security',
	},
	{
		id: 3,
		image:
			'https://images.unsplash.com/photo-1597733336794-12d05021d510?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Tích hợp dễ dàng',
		description:
			'API mở và hỗ trợ đa nền tảng, dễ dàng tích hợp với các hệ thống ERP, CRM hiện có mà không gián đoạn hoạt động kinh doanh.',
		highlight: 'Seamless Integration',
	},
	{
		id: 4,
		image:
			'https://images.unsplash.com/photo-1709715357479-591f9971fb05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Hỗ trợ 24/7',
		description:
			'Đội ngũ chuyên gia tận tâm với kinh nghiệm sâu rộng, sẵn sàng hỗ trợ bạn mọi lúc, mọi nơi thông qua nhiều kênh liên lạc khác nhau.',
		highlight: '24/7 Support',
	},
];

const fadeInUp = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.7, ease: easeInOut },
	},
};

const cardVariants = {
	hidden: { opacity: 0, y: 40, scale: 0.97 },
	visible: (i: number) => ({
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { delay: i * 0.13, duration: 0.5, ease: easeInOut },
	}),
};
const badgeVariants = {
	hidden: { opacity: 0, y: -10, scale: 0.8 },
	visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: easeInOut } },
};
const imageVariants = {
	hidden: { opacity: 0, scale: 0.9 },
	visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easeInOut, delay: 0.1 } },
};
const contentVariants = {
	hidden: { opacity: 0, x: 20 },
	visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easeInOut, delay: 0.15 } },
};
const decoVariants = {
	hidden: { opacity: 0, scale: 0.7 },
	visible: { opacity: 0.2, scale: 1, transition: { duration: 0.6, ease: easeInOut, delay: 0.2 } },
};

const FeaturesGrid = () => {
	return (
		<motion.section
			className="py-20 bg-gradient-to-b from-gray-50 to-white"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.3 }}
			variants={fadeInUp}
		>
			<div className="container mx-auto px-4">
				<div className="text-center mb-16">
					<div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
						🚀 Tính năng vượt trội
					</div>
					<h2 className="text-4xl font-bold text-gray-900 mb-4">
						Tại sao chọn Quản trị số?
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						Những tính năng độc đáo giúp doanh nghiệp của bạn dẫn đầu trong cuộc
						cách mạng chuyển đổi số
					</p>
				</div>

				<div className="grid md:grid-cols-2 gap-8 lg:gap-12">
					<AnimatePresence>
						{features.map((feature, index) => (
							<motion.div
								key={feature.id}
								className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-500"
								custom={index}
								initial="hidden"
								animate="visible"
								exit="hidden"
								variants={cardVariants}
								whileHover={{ scale: 1.025 }}
							>
								{/* Highlight Badge */}
								<motion.div className="absolute -top-3 left-8" variants={badgeVariants} initial="hidden" animate="visible">
									<span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-lg">
										{feature.highlight}
									</span>
								</motion.div>
								<div className="flex gap-6">
									{/* Image */}
									<motion.div className="flex-shrink-0" variants={imageVariants} initial="hidden" animate="visible">
										<div className="size-40 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
											<Image
												width={1200}
              									height={800}
												src={feature.image}
												alt={feature.title}
												className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
											/>
										</div>
									</motion.div>
									{/* Content */}
									<motion.div className="flex-1 space-y-4" variants={contentVariants} initial="hidden" animate="visible">
										<h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
											{feature.title}
										</h3>
										<p className="text-gray-600 leading-relaxed">
											{feature.description}
										</p>
										<motion.button
											className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 group/btn"
											whileHover={{ scale: 1.08 }}
											whileTap={{ scale: 0.96 }}
										>
											Tìm hiểu thêm
											<svg
												className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M17 8l4 4m0 0l-4 4m4-4H3"
												/>
											</svg>
										</motion.button>
									</motion.div>
								</div>

								{/* Decorative elements */}
								<motion.div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full group-hover:opacity-40 transition-opacity duration-300" variants={decoVariants} initial="hidden" animate="visible" />
								<motion.div className="absolute bottom-4 right-6 w-8 h-8 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full group-hover:opacity-40 transition-opacity duration-300" variants={decoVariants} initial="hidden" animate="visible" />
							</motion.div>
						))}
					</AnimatePresence>
				</div>
			</div>
		</motion.section>
	);
};

export default FeaturesGrid;
