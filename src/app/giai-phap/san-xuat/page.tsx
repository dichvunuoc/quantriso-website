import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import React from "react";

export default function SanXuatPage() {
  return (
    <main className="bg-blue-50 text-blue-900 font-sans">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[100vh] md:h-[600px] flex flex-col justify-center items-start px-4 md:px-[120px] md:pt-[60px]"
      >
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/hero.mp4"
          poster="/images/hero.png"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white/60 to-indigo-50/60 z-0" />

        <div className="z-10">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
            GIẢI PHÁP ERP CHO
            <span className="text-blue-600 lg:block"> NGÀNH SẢN XUẤT</span>
          </h1>
          <p className="text-base lg:text-xl mt-4 text-gray-600 leading-relaxed max-w-lg">
            Giải pháp Quản trị số giúp các doanh nghiệp sản xuất nâng cao năng suất, tối ưu quy trình và ra quyết định hiệu quả hơn.
          </p>
          <button className="mt-6 bg-blue-600 text-white cursor-pointer px-6 py-3 text-sm md:px-8 md:py-4 md:text-lg rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Bắt đầu ngay
          </button>
        </div>
      </section>

      {/* Key Challenges Section */}
      <section className="max-w-6xl mx-auto py-12 md:py-16 px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-10 text-center">
          THÁCH THỨC NGÀNH SẢN XUẤT
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
              alt="Wind Turbine"
              className="mx-auto mb-3 md:mb-4 rounded"
            />
            <p className="text-sm md:text-base">
              Quy trình sản xuất chưa tối ưu dẫn đến thời gian ngừng máy và chi phí tăng cao.
            </p>
          </div>
          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
              alt="Office Meeting"
              className="mx-auto mb-3 md:mb-4 rounded"
            />
            <p className="text-sm md:text-base">
              Thiếu hệ thống thông tin tích hợp gây chậm trễ và sai sót trong lập kế hoạch, điều hành sản xuất.
            </p>
          </div>
          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
              alt="Engineers"
              className="mx-auto mb-3 md:mb-4 rounded"
            />
            <p className="text-sm md:text-base">
              Khó kiểm soát tồn kho vật tư, gây lãng phí và giảm hiệu quả sản xuất.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="max-w-6xl mx-auto py-16 px-6 bg-white rounded">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          TÍNH NĂNG NỔI BẬT CỦA ERP CHO NGÀNH SẢN XUẤT
        </h2>
        <div className="md:flex md:items-center md:space-x-10">
          <div className="md:w-1/2 mb-6 md:mb-0">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
              alt="Production Line"
              className="rounded"
            />
          </div>
          <div className="md:w-1/2 space-y-4">
            <div className="border p-4 rounded shadow-sm">
              <h3 className="font-semibold mb-2">Quản lý lệnh sản xuất</h3>
              <p>
                Quản lý lệnh sản xuất hiệu quả, đảm bảo giao hàng đúng hạn và kiểm soát chất lượng.
              </p>
            </div>
            <div className="border p-4 rounded shadow-sm">
              <h3 className="font-semibold mb-2">Tự động hóa lập kế hoạch sản xuất</h3>
              <p>
                Tự động hóa lịch sản xuất, theo dõi tiến độ theo thời gian thực.
              </p>
            </div>
            <div className="border p-4 rounded shadow-sm">
              <h3 className="font-semibold mb-2">Tích hợp hệ thống mã vạch</h3>
              <p>
                Tích hợp quét mã vạch để kiểm soát tồn kho và sản xuất chính xác.
              </p>
            </div>
            <div className="border p-4 rounded shadow-sm">
              <h3 className="font-semibold mb-2">Quản lý định mức linh hoạt</h3>
              <p>
                Quản lý cấu trúc sản phẩm, vật tư phức tạp một cách linh hoạt.
              </p>
            </div>
            <div className="border p-4 rounded shadow-sm">
              <h3 className="font-semibold mb-2">Kiểm soát chất lượng ổn định</h3>
              <p>
                Đảm bảo chất lượng sản phẩm với quy trình kiểm soát chất lượng tích hợp.
              </p>
            </div>
            <div className="border p-4 rounded shadow-sm">
              <h3 className="font-semibold mb-2">Bảo trì thiết bị chủ động</h3>
              <p>
                Lên kế hoạch bảo trì, giảm thời gian ngừng máy và kéo dài tuổi thọ thiết bị.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          VÌ SAO CHỌN QUẢN TRỊ SỐ ĐỂ TRIỂN KHAI ERP NGÀNH SẢN XUẤT?
        </h2>
        <p className="text-center mb-10 max-w-4xl mx-auto">
          Đột phá hiệu quả sản xuất với giải pháp ERP từ Quản trị số.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="border p-6 rounded shadow-sm">
            <h3 className="font-semibold mb-4">Giải pháp phù hợp cho từng doanh nghiệp</h3>
            <p>
              Quản trị số cung cấp giải pháp ERP tối ưu hóa quy trình sản xuất, tăng năng suất.
            </p>
          </div>
          <div className="border p-6 rounded shadow-sm">
            <h3 className="font-semibold mb-4">Tối ưu vận hành, giảm chi phí</h3>
            <p>
              Chúng tôi mang đến giải pháp cá nhân hóa, giúp doanh nghiệp vận hành hiệu quả, tiết kiệm chi phí.
            </p>
          </div>
          <div className="border p-6 rounded shadow-sm">
            <h3 className="font-semibold mb-4">Chuyên sâu ngành sản xuất</h3>
            <p>
              Đội ngũ chuyên gia giàu kinh nghiệm triển khai ERP cho ngành sản xuất.
            </p>
          </div>
          <div className="border p-6 rounded shadow-sm">
            <h3 className="font-semibold mb-4">Hỗ trợ tận nơi, cải tiến liên tục</h3>
            <p>
              Quản trị số đồng hành cùng doanh nghiệp với dịch vụ hỗ trợ và cải tiến liên tục.
            </p>
          </div>
        </div>
        <div className="text-center mt-10">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
            Xem các dự án ERP thành công →
          </button>
        </div>
      </section>

      {/* Customers Section */}
      <section className="max-w-6xl mx-auto py-16 px-6 bg-white rounded">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          KHÁCH HÀNG NGÀNH SẢN XUẤT ĐÃ TIN DÙNG QUẢN TRỊ SỐ
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center justify-center">
          <img src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Vinamilk_logo.svg" alt="Vinamilk" className="mx-auto h-12 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/6d/Vietcombank_logo_fixed.svg" alt="Vietcombank" className="mx-auto h-12 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/bd/Vietnam_Airlines_logo_2015.svg" alt="Vietnam Airlines" className="mx-auto h-12 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Vingroup_logo_small.svg" alt="Vingroup" className="mx-auto h-12 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Logo_Highlands_Coffee_5G.svg" alt="Highlands Coffee" className="mx-auto h-12 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/3d/SABECO_Brewery.png" alt="Sabeco" className="mx-auto h-12 object-contain" />

        </div>
      </section>

      {/* Customer Success Stories Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          CÂU CHUYỆN THÀNH CÔNG CỦA KHÁCH HÀNG
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
              alt="Success Story 1"
              className="w-full"
            />
            <div className="p-4">
              <h3 className="font-semibold mb-2">Tiêu đề 1</h3>
              <p>Mô tả ngắn về câu chuyện thành công 1.</p>
            </div>
          </div>
          <div className="rounded overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
              alt="Success Story 2"
              className="w-full"
            />
            <div className="p-4">
              <h3 className="font-semibold mb-2">Tiêu đề 2</h3>
              <p>Mô tả ngắn về câu chuyện thành công 2.</p>
            </div>
          </div>
          <div className="rounded overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
              alt="Success Story 3"
              className="w-full"
            />
            <div className="p-4">
              <h3 className="font-semibold mb-2">Tiêu đề 3</h3>
              <p>Mô tả ngắn về câu chuyện thành công 3.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-700 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Sẵn sàng chuyển đổi doanh nghiệp?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Liên hệ chuyên gia Quản trị số để được tư vấn giải pháp ERP tối ưu cho sản xuất.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Điện thoại</p>
                    <p className="text-blue-100">+84 (0) 28 1234 5678</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-blue-100">info@quantriso.vn</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-orange-500 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Địa chỉ</p>
                    <p className="text-blue-100">TP. Hồ Chí Minh, Việt Nam</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Đăng ký tư vấn</CardTitle>
                <CardDescription className="text-blue-100">
                  Điền thông tin, Quản trị số sẽ liên hệ bạn trong 24h.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-white">Họ</Label>
                    <Input id="firstName" className="bg-white/10 border-white/20 text-white placeholder:text-white/60" />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-white">Tên</Label>
                    <Input id="lastName" className="bg-white/10 border-white/20 text-white placeholder:text-white/60" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input id="email" type="email" className="bg-white/10 border-white/20 text-white placeholder:text-white/60" />
                </div>
                <div>
                  <Label htmlFor="company" className="text-white">Công ty</Label>
                  <Input id="company" className="bg-white/10 border-white/20 text-white placeholder:text-white/60" />
                </div>
                <div>
                  <Label htmlFor="message" className="text-white">Nội dung</Label>
                  <Textarea id="message" rows={4} className="bg-white/10 border-white/20 text-white placeholder:text-white/60" />
                </div>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  Gửi thông tin
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold mb-10 text-center">CÂU HỎI THƯỜNG GẶP</h2>
        <div className="space-y-4 max-w-3xl mx-auto">
          <details className="border rounded p-4">
            <summary className="font-semibold cursor-pointer">
              ERP là gì và lợi ích cho doanh nghiệp sản xuất?
            </summary>
            <p className="mt-2">
              ERP (Quản trị nguồn lực doanh nghiệp) tích hợp các quy trình cốt lõi giúp nâng cao hiệu quả và ra quyết định nhanh chóng.
            </p>
          </details>
          <details className="border rounded p-4">
            <summary className="font-semibold cursor-pointer">
              Thời gian triển khai ERP mất bao lâu?
            </summary>
            <p className="mt-2">
              Thời gian triển khai phụ thuộc vào quy mô và mức độ phức tạp của doanh nghiệp.
            </p>
          </details>
          <details className="border rounded p-4">
            <summary className="font-semibold cursor-pointer">
              Giải pháp ERP có tùy chỉnh theo nhu cầu không?
            </summary>
            <p className="mt-2">
              Có, Quản trị số cung cấp giải pháp ERP linh hoạt, đáp ứng nhu cầu đặc thù của từng doanh nghiệp.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
