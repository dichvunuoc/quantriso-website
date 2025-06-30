
const industries = [
  {
    id: 1,
    name: 'Sản xuất',
    description: 'Giải pháp quản lý sản xuất thông minh, tối ưu hóa quy trình và năng suất.',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['ERP tích hợp', 'IoT monitoring', 'Quality control']
  },
  {
    id: 2,
    name: 'Giáo dục',
    description: 'Nền tảng quản lý giáo dục hiện đại, kết nối học sinh - giáo viên - phụ huynh.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['LMS tích hợp', 'Quản lý điểm số', 'Theo dõi tiến độ']
  },
  {
    id: 3,
    name: 'Bán lẻ',
    description: 'Hệ thống POS và quản lý chuỗi bán lẻ toàn diện từ online đến offline.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Multi-channel', 'Inventory sync', 'Customer analytics']
  },
  {
    id: 4,
    name: 'Dịch vụ',
    description: 'Quản lý dịch vụ khách hàng chuyên nghiệp với CRM và ticketing tích hợp.',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Service desk', 'SLA tracking', 'Customer portal']
  },
  {
    id: 5,
    name: 'Xây dựng',
    description: 'Giải pháp quản lý chi tiết dự án xây dựng từ thiết kế đến bàn giao.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Project timeline', 'Resource planning', 'Cost control']
  },
  {
    id: 6,
    name: 'Y tế',
    description: 'Hệ thống quản lý bệnh viện và phòng khám hiện đại, bảo mật cao.',
    image: 'https://images.unsplash.com/photo-1578496480240-32d3e0c04525?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['EMR system', 'Appointment booking', 'Medical analytics']
  }
];

const IndustrySection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Ngành nghề phục vụ
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Giải pháp chuyên biệt cho từng lĩnh vực kinh doanh
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map(industry => (
            <div 
              key={industry.id}
              className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={industry.image}
                  alt={industry.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-blue-600/20 group-hover:bg-blue-600/30 transition-colors duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {industry.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {industry.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {industry.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Tìm hiểu thêm
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustrySection;
