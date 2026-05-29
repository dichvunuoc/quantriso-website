"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Clock, Send, Rocket, Zap, Handshake, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "motion/react";
import Link from "next/link";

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
      title: "Email phòng cố vấn",
      value: "info@quantriso.vn",
      description: "Phản hồi giải pháp trong 2 giờ",
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      icon: Phone,
      title: "Hotline hỗ trợ",
      value: "+84 981 325 335",
      description: "Thứ 2 – Thứ 6: 8:00 – 18:00",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      icon: MapPin,
      title: "Trụ sở văn phòng",
      value: "Tòa C+ Office, Cầu Giấy, Hà Nội",
      description: "Đặt lịch hẹn khảo sát trực tiếp",
      color: "bg-purple-50 text-purple-600 border-purple-100"
    },
    {
      icon: Clock,
      title: "SLA Vận hành",
      value: "Kỹ thuật đồng hành 24/7/365",
      description: "Kênh phản hồi khẩn cấp riêng biệt",
      color: "bg-amber-50 text-amber-600 border-amber-100"
    }
  ];

  const services = [
    "Tư vấn chuyển đổi số doanh nghiệp",
    "Phân hệ Kế toán & Thuế tự động (VAS)",
    "Hệ thống quản lý trường học iClass",
    "May đo mini-app nghiệp vụ riêng",
    "Tích hợp trợ lý ảo AI Agent",
    "Khác"
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 bg-grid-pattern dark:bg-grid-pattern-dark relative overflow-hidden pt-[140px] pb-24">
      {/* Radial glow effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] glow-orb rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] glow-orb-cyan rounded-full pointer-events-none" />

      <main className="container mx-auto px-4 relative z-10">
        
        {/* Breadcrumb */}
        <div className="flex items-center justify-center space-x-2 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
          <Link href="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
          <span>/</span>
          <span className="text-slate-600 dark:text-slate-400 dark:text-slate-500">Liên hệ</span>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-600 tracking-wider uppercase">
            <span>🛡 Tư vấn lộ trình chuyển đổi số</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-900 to-blue-900 dark:from-white dark:via-cyan-200 dark:to-blue-400">
            Kết nối cùng kỹ sư giải pháp
          </h1>
          <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
            Hãy chia sẻ nhu cầu, khó khăn và bài toán nghiệp vụ hiện tại của bạn. Đội ngũ kỹ sư giải pháp của chúng tôi sẽ thiết lập lộ trình tối ưu và cung cấp bản dùng thử miễn phí trong 24 giờ.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Contact Form Container (Spans 2) */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-8 shadow-xl backdrop-blur-md space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/10 shrink-0">
                  <Send size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">Gửi yêu cầu tư vấn & Nhận tài khoản Demo</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 dark:text-slate-500 font-medium mt-1">Vui lòng điền thông tin chi tiết bên dưới, chúng tôi cam kết phản hồi chính xác.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Họ và tên *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Nguyễn Văn A"
                      className="h-12 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-500/20 rounded-xl bg-white dark:bg-slate-900/40 shadow-sm font-semibold text-slate-800 dark:text-slate-200 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Email liên hệ *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="email@congty.vn"
                      className="h-12 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-500/20 rounded-xl bg-white dark:bg-slate-900/40 shadow-sm font-semibold text-slate-800 dark:text-slate-200 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Số điện thoại *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="09xx xxx xxx"
                      className="h-12 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-500/20 rounded-xl bg-white dark:bg-slate-900/40 shadow-sm font-semibold text-slate-800 dark:text-slate-200 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Tên công ty / Doanh nghiệp</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Tên công ty"
                      className="h-12 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-500/20 rounded-xl bg-white dark:bg-slate-900/40 shadow-sm font-semibold text-slate-800 dark:text-slate-200 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Phân hệ nghiệp vụ quan tâm</Label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="flex h-12 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/40 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 focus-visible:border-blue-500 font-semibold text-slate-700 dark:text-slate-300 shadow-sm"
                    >
                      <option value="">Chọn giải pháp</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Chủ đề chính</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Tiêu đề yêu cầu"
                      className="h-12 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-500/20 rounded-xl bg-white dark:bg-slate-900/40 shadow-sm font-semibold text-slate-800 dark:text-slate-200 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Mô tả bài toán nghiệp vụ / Yêu cầu chi tiết *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Mô tả cụ thể khó khăn hiện tại, quy mô tổ chức hoặc các phân hệ mong muốn tích hợp để kỹ sư chuẩn bị chính xác..."
                    rows={5}
                    className="border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-500/20 rounded-xl bg-white dark:bg-slate-900/40 shadow-sm resize-none font-semibold text-slate-800 dark:text-slate-200 text-sm"
                  />
                </div>

                <Separator className="bg-slate-100 dark:bg-slate-800 my-4" />

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all duration-300 transform active:scale-95 shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                      <span>Đang tiếp nhận...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <Send size={16} />
                      <span>Gửi yêu cầu & Đăng ký Demo</span>
                    </div>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white/80 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-8 shadow-xl backdrop-blur-md space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">Kênh kết nối chính thức</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 dark:text-slate-500 font-medium mt-1">Nhiều lựa chọn kết nối trực tiếp với đội ngũ cố vấn</p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 hover:border-blue-100 dark:hover:border-blue-800/40 transition-colors shadow-sm duration-300">
                      <div className={`p-3 rounded-xl border shrink-0 ${info.color}`}>
                        <Icon size={20} />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{info.title}</h4>
                        <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{info.value}</p>
                        <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 dark:text-slate-500">{info.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-24 max-w-7xl mx-auto bg-white/60 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-8 shadow-xl backdrop-blur-md">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-center text-slate-900 dark:text-slate-100 mb-12">
            Cam kết đồng hành tiêu chuẩn doanh nghiệp
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group space-y-4">
              <div className="bg-blue-50 border border-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-blue-600 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <Rocket size={24} />
              </div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-slate-100">Khảo sát & Tư vấn 1-1</h3>
              <p className="text-slate-500 dark:text-slate-400 dark:text-slate-500 text-xs leading-relaxed font-semibold max-w-xs mx-auto">
                Đội ngũ cố vấn 10+ năm kinh nghiệm trực tiếp làm việc, tối ưu lộ trình theo đặc thù từng doanh nghiệp.
              </p>
            </div>
            
            <div className="text-center group space-y-4">
              <div className="bg-emerald-50 border border-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <Zap size={24} />
              </div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-slate-100">Chuyển giao mượt mà</h3>
              <p className="text-slate-500 dark:text-slate-400 dark:text-slate-500 text-xs leading-relaxed font-semibold max-w-xs mx-auto">
                Hỗ trợ di chuyển dữ liệu cũ từ Excel hoặc phần mềm cũ sang, đào tạo và bàn giao hoàn thiện trong 48 giờ.
              </p>
            </div>
            
            <div className="text-center group space-y-4">
              <div className="bg-purple-50 border border-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-purple-600 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <Handshake size={24} />
              </div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-slate-100">Hỗ trợ trọn đời (SLA)</h3>
              <p className="text-slate-500 dark:text-slate-400 dark:text-slate-500 text-xs leading-relaxed font-semibold max-w-xs mx-auto">
                Luôn kết nối và hỗ trợ trực tiếp. Đảm bảo thời gian Uptime hệ thống đạt mức 99.99% liên tục.
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Contact;
