import { Star, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Minh Hoàng',
    position: 'CEO, ABC Manufacturing',
    company: 'Công ty TNHH ABC',
    content: 'Quản trị số đã giúp chúng tôi tối ưu hóa toàn bộ quy trình sản xuất. Hiệu quả tăng 40% chỉ trong 6 tháng đầu triển khai.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5
  },
  {
    id: 2,
    name: 'Trần Thị Mai',
    position: 'Hiệu trưởng, Trường THPT XYZ',
    company: 'Trường THPT XYZ',
    content: 'Hệ thống quản lý giáo dục rất trực quan và dễ sử dụng. Giáo viên và phụ huynh đều hài lòng với tính năng theo dõi học tập.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5
  },
  {
    id: 3,
    name: 'Lê Văn Đức',
    position: 'Giám đốc vận hành, Tech Retail',
    company: 'Tech Retail Chain',
    content: 'Giải pháp bán lẻ đa kênh giúp chúng tôi đồng bộ hóa toàn bộ hệ thống từ online đến các cửa hàng truyền thống.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    rating: 5
  }
];

const TestimonialSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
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
          {testimonials.map(testimonial => (
            <div 
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" fill="currentColor" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-gray-700 mb-8 leading-relaxed text-lg">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.position}</div>
                  <div className="text-sm text-blue-600 font-medium">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">1000+</div>
            <div className="text-gray-600 font-medium">Khách hàng tin tưởng</div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600 font-medium">Ứng dụng tích hợp</div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
            <div className="text-gray-600 font-medium">Thời gian hoạt động</div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-gray-600 font-medium">Hỗ trợ khách hàng</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
