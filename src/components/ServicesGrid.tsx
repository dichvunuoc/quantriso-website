import { ArrowRight } from 'lucide-react';
import Image from "next/image";

const services = [
	{
		id: 1,
		image:
			'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Phát triển ứng dụng',
		description:
			'Thiết kế và phát triển ứng dụng di động và web theo yêu cầu riêng của doanh nghiệp.',
	},
	{
		id: 2,
		image:
			'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Tư vấn công nghệ',
		description:
			'Đội ngũ chuyên gia tư vấn giải pháp công nghệ phù hợp với từng ngành nghề.',
	},
	{
		id: 3,
		image:
			'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Bảo trì hệ thống',
		description:
			'Dịch vụ bảo trì và nâng cấp hệ thống đảm bảo hoạt động ổn định 24/7.',
	},
	{
		id: 4,
		image:
			'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Đào tạo nhân sự',
		description:
			'Chương trình đào tạo chuyên sâu giúp đội ngũ thành thạo công nghệ mới.',
	},
	{
		id: 5,
		image:
			'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Tích hợp hệ thống',
		description:
			'Kết nối và đồng bộ các hệ thống khác nhau trong doanh nghiệp của bạn.',
	},
	{
		id: 6,
		image:
			'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
		title: 'Phân tích dữ liệu',
		description:
			'Giải pháp phân tích dữ liệu thông minh giúp ra quyết định chính xác.',
	},
];

const ServicesGrid = () => {
	return (
		<section
			id="services"
			className="py-24 bg-gradient-to-b from-slate-50 to-white"
		>
			<div className="container mx-auto px-4">
				<div className="text-center mb-16">
					<h2 className="text-4xl font-bold text-gray-900 mb-4">
						Dịch vụ của chúng tôi
					</h2>
					<p className="text-xl text-gray-600 max-w-2xl mx-auto">
						Gói dịch vụ toàn diện từ tư vấn đến triển khai và bảo trì hệ thống
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{services.map((service) => (
						<div
							key={service.id}
							className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1"
						>
							<div className="aspect-video overflow-hidden">
								<Image
									width={1200}
                					height={800}
									src={service.image}
									alt={service.title}
									className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
								/>
							</div>
							<div className="p-6">
								<h3 className="text-xl font-semibold text-gray-900 mb-3">
									{service.title}
								</h3>
								<p className="text-gray-600 leading-relaxed mb-4">
									{service.description}
								</p>
								<div className="pt-2">
									<span className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors duration-200 cursor-pointer">
										Tìm hiểu thêm
										<ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
									</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ServicesGrid;
