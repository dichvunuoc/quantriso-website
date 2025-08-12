
import Link from "next/link";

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
              <p>📞 +84 981 325 335</p>
              <p>📍 Tầng 4, Tòa C+ Office, tổ 28 P. Thành Thái, Dịch Vọng, Cầu Giấy, Hà Nội 100000</p>
            </div>

            {/* Compact Google Map */}
            <div className="w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.0814041214635!2d105.79334507535523!3d21.02942858062008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab2ba3b01d57%3A0xd718dffcf096e08b!2sC%2B%20Office!5e0!3m2!1svi!2s!4v1752575684476!5m2!1svi!2s"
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
              <li><Link href="/he-sinh-thai/cho-ung-dung" className="hover:text-blue-400 transition-colors">Chợ Ứng dụng</Link></li>
              <li><Link href="/he-sinh-thai/tu-van" className="hover:text-blue-400 transition-colors">Tư vấn</Link></li>
              <li><Link href="/he-sinh-thai/dao-tao" className="hover:text-blue-400 transition-colors">Đào tạo</Link></li>
              <li><Link href="/he-sinh-thai/ai-agent" className="hover:text-blue-400 transition-colors">AI Agent</Link></li>
              {/* <li><Link href="/he-sinh-thai/cong-nghe-giao-duc" className="hover:text-blue-400 transition-colors">Công nghệ Giáo dục</Link></li> */}
              <li><Link href="/he-sinh-thai/qts-iot" className="hover:text-blue-400 transition-colors">QTS iOT</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Giải pháp</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/giai-phap/chinh-quyen-dia-phuong" className="hover:text-blue-400 transition-colors">Chính quyền địa phương</Link></li>
              <li><Link href="/giai-phap/truong-hoc" className="hover:text-blue-400 transition-colors">Trường học</Link></li>
              <li><Link href="/giai-phap/doanh-nghiệp" className="hover:text-blue-400 transition-colors">Doanh nghiệp</Link></li>
              {/* <li><Link href="/giai-phap/dich-vu" className="hover:text-blue-400 transition-colors">Dịch vụ</Link></li>
              <li><Link href="/giai-phap/ban-le-ecommerce" className="hover:text-blue-400 transition-colors">Bán lẻ & eCommerce</Link></li>
              <li><Link href="/giai-phap/xay-dung" className="hover:text-blue-400 transition-colors">Xây dựng</Link></li> */}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Hỗ trợ</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Trung tâm trợ giúp</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Quản trị số. Tất cả quyền được bảo lưu.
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
