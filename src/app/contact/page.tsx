"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Clock, Send, Building2, Users, Award, CheckCircle, Handshake, Rocket, Zap } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
    service: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Tin nhắn đã được gửi thành công!",
      description: "Chúng tôi sẽ phản hồi trong vòng 24 giờ.",
    });
    
    setFormData({ name: "", email: "", phone: "", company: "", subject: "", message: "", service: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@quantriso.vn",
      description: "Phản hồi trong 2-4 giờ",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Phone,
      title: "Hotline",
      value: "+84 24 3928 1234",
      description: "T2-T6: 8:00 - 18:00",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: MapPin,
      title: "Văn phòng",
      value: "Tầng 15, Tòa nhà Landmark 72, Hà Nội",
      description: "Tham quan theo lịch hẹn",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Clock,
      title: "Hỗ trợ 24/7",
      value: "Luôn sẵn sàng",
      description: "Dịch vụ khẩn cấp",
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const services = [
    "Tư vấn chuyển đổi số",
    "Quản trị hệ thống",
    "Phát triển phần mềm",
    "Bảo mật thông tin",
    "Đào tạo nhân sự",
    "Khác"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      
      <main className="container mx-auto px-4 py-20">
        {/* Hero Section */}
        <div className="text-center mb-16 pt-[40px] animate-fade-in">
          <Badge variant="outline" className="mb-4 text-blue-600 border-blue-200">
            Liên hệ tư vấn
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
            Kết nối với chúng tôi
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Đội ngũ chuyên gia sẵn sàng đồng hành cùng bạn trong hành trình chuyển đổi số. 
            Hãy chia sẻ nhu cầu để chúng tôi tư vấn giải pháp tối ưu nhất.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-3 rounded-lg">
                    <Send className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl text-gray-900">Gửi yêu cầu tư vấn</CardTitle>
                    <CardDescription className="text-gray-600">
                      Điền thông tin chi tiết để nhận được tư vấn chính xác nhất
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
                        Họ và tên *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="VD: Nguyễn Văn A"
                        className="h-12 border-gray-200 focus:border-blue-400 focus:ring-blue-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                        Email liên hệ *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your@company.com"
                        className="h-12 border-gray-200 focus:border-blue-400 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                        Số điện thoại
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="0xxx xxx xxx"
                        className="h-12 border-gray-200 focus:border-blue-400 focus:ring-blue-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-sm font-semibold text-gray-700">
                        Công ty/Tổ chức
                      </Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Tên công ty"
                        className="h-12 border-gray-200 focus:border-blue-400 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-semibold text-gray-700">
                        Dịch vụ quan tâm
                      </Label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="flex h-12 w-full rounded-md border border-gray-200 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                      >
                        <option value="">Chọn dịch vụ</option>
                        {services.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-sm font-semibold text-gray-700">
                        Chủ đề
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Tiêu đề yêu cầu"
                        className="h-12 border-gray-200 focus:border-blue-400 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-semibold text-gray-700">
                      Mô tả chi tiết *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Mô tả chi tiết nhu cầu, yêu cầu và mong muốn của bạn..."
                      rows={6}
                      className="border-gray-200 focus:border-blue-400 focus:ring-blue-100 resize-none"
                    />
                  </div>

                  <Separator />

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Đang gửi...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Gửi yêu cầu tư vấn
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">
                  Thông tin liên hệ
                </CardTitle>
                <CardDescription>
                  Nhiều cách để kết nối với chúng tôi
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className={`p-3 rounded-lg ${info.color}`}>
                      <info.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                      <p className="text-blue-600 font-medium mb-1">{info.value}</p>
                      <p className="text-gray-600 text-sm">{info.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-20 bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Tại sao chọn Quản trị số?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Tư vấn chuyên sâu</h3>
              <p className="text-gray-600 leading-relaxed">
                Đội ngũ chuyên gia 10+ năm kinh nghiệm, am hiểu sâu về chuyển đổi số
              </p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Triển khai nhanh chóng</h3>
              <p className="text-gray-600 leading-relaxed">
                Phương pháp linh hoạt, triển khai từng giai đoạn để tối ưu hiệu quả
              </p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Handshake className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Hỗ trợ toàn diện</h3>
              <p className="text-gray-600 leading-relaxed">
                Đồng hành từ tư vấn, triển khai đến vận hành và bảo trì dài hạn
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
