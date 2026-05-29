import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { 
  MessageCircle, 
  Users, 
  Zap, 
  BarChart3, 
  CheckCircle,
  Star,
  ArrowRight,
  Play,
  Globe,
  Shield,
  Headphones,
  TrendingUp,
  Database,
  Cpu,
  Layers,
  FileText,
  Monitor,
  Building,
  UserCheck,
  PhoneCall,
  ChevronRight,
  Award,
  Briefcase,
  CreditCard
} from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section className="pb-20 pt-[120px] px-4 text-center bg-gradient-to-br from-blue-50 dark:from-slate-950 to-indigo-100 dark:to-slate-900/60">
        <div className="container mx-auto max-w-6xl">
          <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">
            🚀 Ra mắt phiên bản mới với AI tiên tiến
          </Badge>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Khám Phá Sức Mạnh <br />
            Quản Trị Số AI Agent
          </h1>
          <p className="text-xl text-gray-600 dark:text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Giải pháp AI tự động hóa toàn diện cho doanh nghiệp hiện đại. Tối ưu hóa quy trình, 
            tăng hiệu quả làm việc và giảm chi phí vận hành với công nghệ trí tuệ nhân tạo tiên tiến nhất.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4 text-white">
              Bắt đầu miễn phí
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8 py-4">
              <Play className="mr-2 w-5 h-5" />
              Xem video demo
            </Button>
          </div>
          
          {/* Dashboard Preview */}
          <div className="relative max-w-5xl mx-auto">
            <div className="bg-white dark:bg-slate-900/40 rounded-2xl shadow-2xl border border-blue-100 p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-blue-100">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-blue-600" />
                      </div>
                      <Badge className="bg-green-100 text-green-800">+24%</Badge>
                    </div>
                    <CardTitle className="text-lg">Hiệu suất tổng thể</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-600 mb-2">94.8%</div>
                    <p className="text-sm text-gray-600 dark:text-slate-400">Tăng trưởng so với tháng trước</p>
                  </CardContent>
                </Card>
                
                <Card className="border-blue-100">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-green-600" />
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">Hoạt động</Badge>
                    </div>
                    <CardTitle className="text-lg">Người dùng hoạt động</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600 mb-2">1,847</div>
                    <p className="text-sm text-gray-600 dark:text-slate-400">Trong 30 ngày qua</p>
                  </CardContent>
                </Card>
                
                <Card className="border-blue-100">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-purple-600" />
                      </div>
                      <Badge className="bg-purple-100 text-purple-800">AI</Badge>
                    </div>
                    <CardTitle className="text-lg">Tác vụ tự động</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-purple-600 mb-2">1,046</div>
                    <p className="text-sm text-gray-600 dark:text-slate-400">Hoàn thành hôm nay</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">1,000+</div>
              <div className="text-blue-100">Doanh nghiệp tin tưởng</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Độ tin cậy hệ thống</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Hỗ trợ không giới hạn</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">60%</div>
              <div className="text-blue-100">Tiết kiệm chi phí vận hành</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Capabilities Section */}
      <section className="py-20 px-4 bg-white dark:bg-slate-900/40">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-slate-100">
              Khả năng AI vượt trội <br />
              <span className="text-blue-600">cho mọi ngành nghề</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-400 max-w-3xl mx-auto">
              Từ phân tích dữ liệu thông minh đến tự động hóa quy trình phức tạp, 
              AI Agent mang đến sức mạnh tính toán không giới hạn.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-blue-100 group">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <MessageCircle className="w-7 h-7 text-blue-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">Chat AI Thông Minh</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-slate-400 mb-4">
                  Chatbot AI hiểu ngữ cảnh, trả lời chính xác và học hỏi từ mỗi cuộc hội thoại 
                  để cải thiện trải nghiệm khách hàng.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Xử lý đa ngôn ngữ
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Tích hợp đa kênh
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Học máy liên tục
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-blue-100 group">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
                  <BarChart3 className="w-7 h-7 text-green-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">Phân Tích Dữ Liệu AI</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-slate-400 mb-4">
                  Phân tích dữ liệu phức tạp trong thời gian thực, tạo báo cáo chi tiết 
                  và đưa ra những insight có giá trị.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Xử lý Big Data
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Dự đoán xu hướng
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Báo cáo tự động
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-blue-100 group">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
                  <Zap className="w-7 h-7 text-purple-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">Tự Động Hóa Quy Trình</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-slate-400 mb-4">
                  Tự động hóa các tác vụ phức tạp, từ xử lý đơn hàng đến quản lý 
                  dự án với độ chính xác tuyệt đối.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Workflow thông minh
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Tích hợp API
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Giám sát real-time
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-blue-100 group">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
                  <Shield className="w-7 h-7 text-orange-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">Bảo Mật Thông Minh</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-slate-400 mb-4">
                  Hệ thống bảo mật AI phát hiện và ngăn chặn các mối đe dọa 
                  trước khi chúng gây tổn hại.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Phát hiện bất thường
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Mã hóa end-to-end
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Tuân thủ quy định
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-blue-100 group">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
                  <TrendingUp className="w-7 h-7 text-indigo-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">Dự Báo Kinh Doanh</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-slate-400 mb-4">
                  AI dự đoán xu hướng thị trường, hành vi khách hàng và cơ hội 
                  kinh doanh với độ chính xác cao.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Mô hình dự báo
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Phân tích thị trường
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Tối ưu ROI
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-blue-100 group">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-pink-600 transition-colors">
                  <UserCheck className="w-7 h-7 text-pink-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">Quản Lý Nhân Sự AI</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-slate-400 mb-4">
                  Tự động hóa quy trình HR từ tuyển dụng, đánh giá hiệu suất 
                  đến phát triển nhân tài.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Tuyển dụng thông minh
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Đánh giá hiệu suất
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Phát triển kỹ năng
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-slate-950">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-slate-100">
              Tích hợp với <br />
              <span className="text-blue-600">hệ thống hiện tại</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
              Kết nối dễ dàng với các ứng dụng và dịch vụ bạn đang sử dụng
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {[
              { name: "Salesforce", icon: Database },
              { name: "Microsoft", icon: Monitor },
              { name: "Google", icon: Globe },
              { name: "Slack", icon: MessageCircle },
              { name: "Zoom", icon: PhoneCall },
              { name: "Shopify", icon: Briefcase },
              { name: "AWS", icon: Cpu },
              { name: "Zapier", icon: Zap },
              { name: "HubSpot", icon: Users },
              { name: "Stripe", icon: CreditCard },
              { name: "Notion", icon: FileText },
              { name: "Figma", icon: Layers }
            ].map((integration, index) => (
              <div key={index} className="flex flex-col items-center p-4 hover:scale-105 transition-transform">
                <div className="w-16 h-16 bg-white dark:bg-slate-900/40 rounded-xl shadow-md flex items-center justify-center mb-3 border border-gray-200 dark:border-slate-800/60">
                  <integration.icon className="w-8 h-8 text-gray-600 dark:text-slate-400" />
                </div>
                <span className="text-sm text-gray-600 dark:text-slate-400 font-medium">{integration.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-white dark:bg-slate-900/40">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-slate-100">
              Ứng dụng thực tế <br />
              <span className="text-blue-600">trong các ngành nghề</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-400">
              Khám phá cách AI Agent đang thay đổi cách làm việc
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-600">
              <CardHeader className="pb-6">
                <div className="flex items-center mb-4">
                  <Building className="w-8 h-8 text-blue-600 mr-3" />
                  <CardTitle className="text-xl">Bán lẻ & Thương mại điện tử</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-600 dark:text-slate-400">
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-blue-600 mr-2 mt-1" />
                    Chatbot tư vấn sản phẩm 24/7
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-blue-600 mr-2 mt-1" />
                    Dự đoán nhu cầu và quản lý kho
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-blue-600 mr-2 mt-1" />
                    Cá nhân hóa trải nghiệm mua sắm
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-blue-600 mr-2 mt-1" />
                    Phân tích hành vi khách hàng
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-600">
              <CardHeader className="pb-6">
                <div className="flex items-center mb-4">
                  <Award className="w-8 h-8 text-green-600 mr-3" />
                  <CardTitle className="text-xl">Tài chính & Ngân hàng</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-600 dark:text-slate-400">
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-green-600 mr-2 mt-1" />
                    Phát hiện gian lận tự động
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-green-600 mr-2 mt-1" />
                    Tư vấn đầu tư thông minh
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-green-600 mr-2 mt-1" />
                    Xử lý hồ sơ vay tự động
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-green-600 mr-2 mt-1" />
                    Dự báo rủi ro tín dụng
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-600">
              <CardHeader className="pb-6">
                <div className="flex items-center mb-4">
                  <Headphones className="w-8 h-8 text-purple-600 mr-3" />
                  <CardTitle className="text-xl">Y tế & Chăm sóc sức khỏe</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-600 dark:text-slate-400">
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-purple-600 mr-2 mt-1" />
                    Chẩn đoán hỗ trợ AI
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-purple-600 mr-2 mt-1" />
                    Quản lý lịch hẹn thông minh
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-purple-600 mr-2 mt-1" />
                    Theo dõi sức khỏe cá nhân
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-purple-600 mr-2 mt-1" />
                    Tối ưu quy trình điều trị
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 dark:from-slate-950 to-indigo-100 dark:to-slate-900/60">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-slate-100">Bảng Giá Linh Hoạt</h2>
            <p className="text-xl text-gray-600 dark:text-slate-400">
              Lựa chọn gói dịch vụ phù hợp với quy mô và nhu cầu doanh nghiệp
            </p>
            <div className="flex justify-center mt-8">
              <div className="bg-white dark:bg-slate-900/40 rounded-lg p-1 border border-gray-200 dark:border-slate-800/60">
                <div className="flex">
                  <button className="px-6 py-2 rounded-md bg-blue-600 text-white font-medium">Hàng tháng</button>
                  <button className="px-6 py-2 rounded-md text-gray-600 dark:text-slate-400 font-medium">Hàng năm (Tiết kiệm 20%)</button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="relative p-8 bg-white dark:bg-slate-900/40">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold">Khởi Đầu</CardTitle>
                <div className="text-5xl font-bold text-blue-600 mt-4">
                  Miễn phí
                </div>
                <CardDescription className="text-lg mt-2">Cho cá nhân và nhóm nhỏ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>5,000 tin nhắn AI/tháng</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>3 chatbot cơ bản</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Tích hợp cơ bản</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Hỗ trợ email</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Phân tích cơ bản</span>
                </div>
                <Button className="w-full mt-8 bg-gray-600 hover:bg-gray-700 text-white">
                  Bắt đầu miễn phí
                </Button>
              </CardContent>
            </Card>

            <Card className="relative p-8 bg-white dark:bg-slate-900/40 border-2 border-blue-600 shadow-xl">
              <Badge className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 text-sm">
                Phổ biến nhất
              </Badge>
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold">Chuyên Nghiệp</CardTitle>
                <div className="text-5xl font-bold text-blue-600 mt-4">
                  Liên hệ
                </div>
                <CardDescription className="text-lg mt-2">Cho doanh nghiệp vừa và nhỏ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>50,000 tin nhắn AI/tháng</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>20 AI Agent nâng cao</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Tích hợp đầy đủ</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Hỗ trợ ưu tiên 24/7</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Phân tích nâng cao</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>API không giới hạn</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Tùy chỉnh giao diện</span>
                </div>
                <Button className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white">
                  Liên hệ tư vấn
                </Button>
              </CardContent>
            </Card>

            <Card className="relative p-8 bg-white dark:bg-slate-900/40">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold">Doanh Nghiệp</CardTitle>
                <div className="text-5xl font-bold text-blue-600 mt-4">
                  Liên hệ
                </div>
                <CardDescription className="text-lg mt-2">Giải pháp tùy chỉnh</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Tin nhắn không giới hạn</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>AI Agent tùy chỉnh</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Triển khai on-premise</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Hỗ trợ dedicated</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>SLA 99.9%</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Đào tạo chuyên sâu</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Tư vấn chiến lược</span>
                </div>
                <Button className="w-full mt-8 bg-purple-600 hover:bg-purple-700 text-white">
                  Liên hệ tư vấn
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white dark:bg-slate-900/40">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-slate-100">Khách Hàng Đánh Giá</h2>
            <p className="text-xl text-gray-600 dark:text-slate-400">
              Những câu chuyện thành công từ cộng đồng người dùng
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-slate-400 mb-6 text-lg leading-relaxed">
                  Quản trị số AI đã thay đổi hoàn toàn cách chúng tôi vận hành. Hiệu quả tăng 400%, 
                  chi phí giảm 60%. Đội ngũ giờ tập trung vào công việc sáng tạo hơn.
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">N</span>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Nguyễn Minh Đức</div>
                    <div className="text-gray-600 dark:text-slate-400">CEO, TechViet Solutions</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-slate-400 mb-6 text-lg leading-relaxed">
                  AI Agent của Quản trị số hiểu rõ khách hàng Việt Nam. Tỷ lệ hài lòng của khách hàng 
                  tăng từ 78% lên 96% chỉ sau 3 tháng triển khai.
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">L</span>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Lê Thị Hương</div>
                    <div className="text-gray-600 dark:text-slate-400">Giám đốc, VietShop Online</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-slate-400 mb-6 text-lg leading-relaxed">
                  Từ startup 10 người đến công ty 500+ nhân viên, Quản trị số AI luôn đồng hành. 
                  Khả năng mở rộng không giới hạn với chi phí hợp lý.
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">P</span>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Phạm Văn Cường</div>
                    <div className="text-gray-600 dark:text-slate-400">CTO, FinTech Vietnam</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-slate-950">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-slate-100">Câu Hỏi Thường Gặp</h2>
            <p className="text-xl text-gray-600 dark:text-slate-400">
              Giải đáp những thắc mắc phổ biến về Quản trị số AI
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Quản trị số AI có thể tích hợp với hệ thống hiện tại không?",
                answer: "Có, chúng tôi hỗ trợ tích hợp với hơn 500 ứng dụng và dịch vụ phổ biến thông qua API và webhook. Đội ngũ kỹ thuật sẽ hỗ trợ triển khai mượt mà không gián đoạn hoạt động kinh doanh."
              },
              {
                question: "Dữ liệu của tôi có được bảo mật không?",
                answer: "Tuyệt đối! Chúng tôi áp dụng tiêu chuẩn bảo mật cấp ngân hàng với mã hóa AES-256, tuân thủ GDPR và ISO 27001. Dữ liệu được lưu trữ tại các trung tâm dữ liệu được chứng nhận tại Việt Nam."
              },
              {
                question: "Tôi có thể hủy dịch vụ bất cứ lúc nào không?",
                answer: "Có, bạn có thể hủy hoặc thay đổi gói dịch vụ bất cứ lúc nào mà không phát sinh phí phạt. Chúng tôi cam kết minh bạch về chính sách và luôn đặt quyền lợi khách hàng lên hàng đầu."
              },
              {
                question: "AI Agent có thể hiểu tiếng Việt tốt không?",
                answer: "Rất tốt! AI Agent được huấn luyện chuyên sâu trên dữ liệu tiếng Việt, hiểu được ngữ cảnh, thành ngữ và văn hóa địa phương. Độ chính xác hiểu ngôn ngữ đạt 98.7% cho tiếng Việt."
              },
              {
                question: "Có hỗ trợ đào tạo sử dụng không?",
                answer: "Có, chúng tôi cung cấp đầy đủ tài liệu hướng dẫn, video tutorial, và đào tạo trực tiếp cho team. Ngoài ra có hỗ trợ 24/7 qua chat, email và hotline."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 dark:text-slate-400 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Sẵn sàng khởi đầu hành trình <br />
            <span className="text-blue-200">chuyển đổi số với AI?</span>
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Tham gia cùng hàng nghìn doanh nghiệp đã tin tưởng Quản trị số AI. 
            Bắt đầu miễn phí ngay hôm nay, không cần thẻ tín dụng.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" className="bg-white dark:bg-slate-900/40 text-blue-600 hover:bg-blue-50 text-lg px-8 py-4">
              Dùng thử miễn phí
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white dark:bg-slate-900/40/10 text-lg px-8 py-4">
              Đặt lịch tư vấn
            </Button>
          </div>
          <p className="text-blue-200 text-sm">
            ⭐ Được tin tưởng bởi 1,000+ doanh nghiệp • Đánh giá 4.9/5 sao
          </p>
        </div>
      </section>
    </div>
  );
};

export default Index;
