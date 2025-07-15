"use client";
import { Star, ArrowRight } from 'lucide-react';
import { motion, easeInOut, AnimatePresence } from 'framer-motion';

const testimonials = [
	{
		id: 1,
		name: 'Nguyễn Minh Hoàng',
		position: 'CEO, ABC Manufacturing',
		company: 'Công ty TNHH ABC',
		content:
			'Quản trị số đã giúp chúng tôi tối ưu hóa toàn bộ quy trình sản xuất. Hiệu quả tăng 40% chỉ trong 6 tháng đầu triển khai.',
		avatar:
			'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
		rating: 5,
	},
	{
		id: 2,
		name: 'Trần Thị Mai',
		position: 'Hiệu trưởng, Trường THPT XYZ',
		company: 'Trường THPT XYZ',
		content:
			'Hệ thống quản lý giáo dục rất trực quan và dễ sử dụng. Giáo viên và phụ huynh đều hài lòng với tính năng theo dõi học tập.',
		avatar:
			'https://images.unsplash.com/photo-1494790108755-2616b332c1b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
		rating: 5,
	},
	{
		id: 3,
		name: 'Lê Văn Đức',
		position: 'Giám đốc vận hành, Tech Retail',
		company: 'Tech Retail Chain',
		content:
			'Giải pháp bán lẻ đa kênh giúp chúng tôi đồng bộ hóa toàn bộ hệ thống từ online đến các cửa hàng truyền thống.',
		avatar:
			'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
		rating: 5,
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
const avatarVariants = {
	hidden: { opacity: 0, scale: 0.7 },
	visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: easeInOut } },
};
const starsVariants = {
	hidden: { opacity: 0, scale: 0.8 },
	visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: easeInOut, delay: 0.1 } },
};
const contentVariants = {
	hidden: { opacity: 0, x: 20 },
	visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easeInOut, delay: 0.15 } },
};
const authorVariants = {
	hidden: { opacity: 0, y: 10 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeInOut, delay: 0.2 } },
};
const statVariants = {
	hidden: { opacity: 0, scale: 0.8 },
	visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.12, duration: 0.4, ease: easeInOut } }),
};

const TestimonialSection = () => {
	return (
		<motion.section
			className="py-24 bg-gradient-to-b from-slate-50 to-white"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.3 }}
			variants={fadeInUp}
		>
			<div className="container mx-auto px-4">
				<div className="text-center mb-16">
					<h2 className="text-4xl font-bold text-gray-900 mb-4">
						Khách hàng nói gì về chúng tôi
					</h2>
					<p className="text-xl text-gray-600 max-w-2xl mx-auto">
						Hàng nghìn doanh nghiệp đã tin tưởng và thành công cùng Quản trị số
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
					<AnimatePresence>
						{testimonials.map((testimonial, index) => (
							<motion.div
								key={testimonial.id}
								className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-300"
								custom={index}
								initial="hidden"
								animate="visible"
								exit="hidden"
								variants={cardVariants}
								whileHover={{ scale: 1.025 }}
							>
								{/* Rating */}
								<motion.div className="flex mb-6" variants={starsVariants} initial="hidden" animate="visible">
									{[...Array(testimonial.rating)].map((_, i) => (
										<Star
											key={i}
											className="w-5 h-5 text-yellow-400 fill-yellow-400"
											fill="currentColor"
										/>
									))}
								</motion.div>
								{/* Content */}
								<motion.blockquote className="text-gray-700 mb-8 leading-relaxed text-lg" variants={contentVariants} initial="hidden" animate="visible">
									"{testimonial.content}"
								</motion.blockquote>
								{/* Author */}
								<motion.div className="flex items-center" variants={authorVariants} initial="hidden" animate="visible">
									<motion.img
										src={testimonial.avatar}
										alt={testimonial.name}
										className="w-12 h-12 rounded-full mr-4 object-cover"
										variants={avatarVariants}
										initial="hidden"
										animate="visible"
									/>
									<div>
										<div className="font-semibold text-gray-900">
											{testimonial.name}
										</div>
										<div className="text-sm text-gray-600">
											{testimonial.position}
										</div>
										<div className="text-sm text-blue-600 font-medium">
											{testimonial.company}
										</div>
									</div>
								</motion.div>
							</motion.div>
						))}
					</AnimatePresence>
				</div>

				{/* Stats */}
				<div className="grid md:grid-cols-4 gap-8 text-center">
					{[
						{ value: '1000+', label: 'Khách hàng tin tưởng' },
						{ value: '50+', label: 'Ứng dụng tích hợp' },
						{ value: '99.9%', label: 'Thời gian hoạt động' },
						{ value: '24/7', label: 'Hỗ trợ khách hàng' },
					].map((stat, i) => (
						<motion.div
							key={i}
							className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
							custom={i}
							initial="hidden"
							animate="visible"
							variants={statVariants}
						>
							<div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
							<div className="text-gray-600 font-medium">{stat.label}</div>
						</motion.div>
					))}
				</div>
			</div>
		</motion.section>
	);
};

export default TestimonialSection;
