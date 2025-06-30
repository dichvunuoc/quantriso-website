
const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info & Map */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-blue-400 mb-4">
              Quản trị số
            </div>
            <p className="text-gray-300 mb-6">
              Nền tảng quản trị doanh nghiệp số hàng đầu Việt Nam. 
              Đồng hành cùng hàng nghìn doanh nghiệp trong hành trình chuyển đổi số.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-gray-300 mb-6">
              <p>📧 info@quantriso.vn</p>
              <p>📞 +84 123 456 789</p>
              <p>📍 123 Đường Nguyễn Huệ, Quận 1, TP.HCM</p>
            </div>

            {/* Compact Google Map */}
            <div className="w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4326061650056!2d106.69589921529203!3d10.776711892247875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4af4e8de3d%3A0x4b35b7b0b7b0b0!2zSOG7kyBDaMOtIE1pbmggQ2l0eSwgVmlldG5hbQ!5e0!3m2!1sen!2sus!4v1635760000000!5m2!1sen!2sus"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
                className="rounded-lg"
              ></iframe>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Hệ sinh thái</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Chợ ứng dụng</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Tư vấn số</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Đào tạo</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">AI Agent</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Công nghệ giáo dục</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">QTS IoT</a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Giải pháp</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sản xuất</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Giáo dục</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Dịch vụ</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Bán lẻ & eCommerce</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Xây dựng</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Hỗ trợ</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Trung tâm trợ giúp</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Tài liệu API</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Video hướng dẫn</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Báo cáo lỗi</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Bảo mật</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Quản trị số. Tất cả quyền được bảo lưu.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">YouTube</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Zalo</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
